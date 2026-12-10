import { configDotenv } from 'dotenv';
configDotenv();
import crypto from 'crypto';
import compression from 'compression';
import e from 'express';
import mongoose from "mongoose";
import session from "express-session";
import router from './routes/routes.js';
import { getVersionedAssetUrls } from './utils/assets.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = e();
app.set('trust proxy', 1);

// Compress HTML, CSS, JS, XML, JSON, and text responses
app.use(compression({ threshold: 512 }));

// Enforce canonical www host when accessed on apex tokorooter.ca
app.use((req, res, next) => {
  const host = (req.headers['x-forwarded-host'] || req.get('host') || '').split(',')[0].trim().toLowerCase();
  if (host === 'tokorooter.ca') {
    return res.redirect(301, `https://www.tokorooter.ca${req.originalUrl}`);
  }
  next();
});

// 1. Middlewares
app.use(e.json());
app.use(e.urlencoded({ extended: true }));
app.use(e.static(path.join(__dirname, 'public'), {
  setHeaders: (res, filePath) => {
    if (filePath.includes(`${path.sep}assets${path.sep}aistudio${path.sep}`)) {
      res.setHeader('Cache-Control', 'no-cache, must-revalidate');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    if (ext === '.css' || ext === '.js' || ext === '.woff2' || ext === '.woff' || ext === '.ttf') {
      const hasVersion = Boolean(res.req && res.req.query && res.req.query.v);
      res.setHeader(
        'Cache-Control',
        hasVersion ? 'public, max-age=31536000, immutable' : 'public, max-age=86400'
      );
    }
  }
}));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use((req, res, next) => {
  res.locals.assetUrls = getVersionedAssetUrls();
  next();
});

const runtimeSessionSecret = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
app.use(session({
  secret: runtimeSessionSecret,
  resave: false,
  saveUninitialized: false
}));

// 2. Database Connection (fail-fast when offline)
mongoose.set('bufferCommands', false);
const dbUrl = process.env.DB_URL || process.env.MONGODB_URI;
if (dbUrl) {
  mongoose.connect(dbUrl, {
      dbName: "plumberSite",
      serverSelectionTimeoutMS: 5000,
      bufferCommands: false
  })
      .then(() => console.log("✅ Database Connected Successfully to 'plumberSite'"))
      .catch(err => {
          console.warn("⚠️ MongoDB not connected — using in-memory fallback:", err.message);
      });
} else {
  console.warn("⚠️ DB_URL not configured — running with in-memory booking store");
}

// 3. IMPORTANT: Use the router correctly
// This maps all routes in routes.js to the root "/"
app.use('/', router);

// Graceful fallback middleware for database errors
app.use((err, req, res, next) => {
  if (err && (err.name === 'MongooseError' || err.name === 'MongoNetworkError' || err.name === 'MongoServerSelectionError' || (err.message && err.message.includes('buffering timed out')))) {
    console.warn('[AI Studio] Database offline — returning mock empty response');
    if (req.method === 'GET') {
      return res.json(req.path.endsWith('s') || req.path.endsWith('s/') ? [] : {});
    }
    return res.status(503).json({ error: 'Service temporarily unavailable (database offline)' });
  }
  next(err);
});

// 4. Start Server
const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server is flying at http://0.0.0.0:${PORT}`);
});
