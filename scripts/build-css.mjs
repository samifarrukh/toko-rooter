import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";

const USED_ICONS = [
  ["solid", "arrow-right"],
  ["solid", "bars"],
  ["solid", "bolt"],
  ["solid", "check"],
  ["solid", "check-circle"],
  ["solid", "chevron-down"],
  ["solid", "chevron-right"],
  ["solid", "clipboard-list"],
  ["solid", "clock"],
  ["solid", "envelope"],
  ["solid", "exclamation-circle"],
  ["solid", "globe"],
  ["solid", "map-marker-alt"],
  ["solid", "paperclip"],
  ["solid", "phone-alt"],
  ["solid", "sign-out-alt"],
  ["solid", "tags"],
  ["solid", "times"],
  ["solid", "tools"],
  ["regular", "clock"],
  ["regular", "flag"],
  ["regular", "trash-alt"],
  ["brands", "whatsapp"]
];

const stylePrefix = {
  solid: "fas",
  regular: "far",
  brands: "fab"
};

function encodeSvgDataUri(svgRaw) {
  const cleaned = svgRaw
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return `url("data:image/svg+xml,${encodeURIComponent(cleaned)
    .replace(/%20/g, " ")
    .replace(/%3D/g, "=")
    .replace(/%3A/g, ":")
    .replace(/%2F/g, "/")}")`;
}

const iconRules = [
  "/* Auto-generated subset of Font Awesome icons used across Toko Rooter */",
  "@layer components {",
  "  .fas, .far, .fab {",
  "    display: inline-block;",
  "    width: 1em;",
  "    height: 1em;",
  "    line-height: 1;",
  "    font-style: normal;",
  "    vertical-align: -0.125em;",
  "    background-color: currentColor;",
  "    -webkit-mask-repeat: no-repeat;",
  "    mask-repeat: no-repeat;",
  "    -webkit-mask-position: center;",
  "    mask-position: center;",
  "    -webkit-mask-size: contain;",
  "    mask-size: contain;",
  "  }"
];

for (const [style, name] of USED_ICONS) {
  const svgPath = path.resolve("node_modules/@fortawesome/fontawesome-free/svgs", style, `${name}.svg`);
  const svgRaw = fs.readFileSync(svgPath, "utf8");
  const uri = encodeSvgDataUri(svgRaw);
  const cls = `.${stylePrefix[style]}.fa-${name}`;
  iconRules.push(`  ${cls} { -webkit-mask-image: ${uri}; mask-image: ${uri}; }`);
}

iconRules.push("}");

fs.mkdirSync("src/styles", { recursive: true });
fs.writeFileSync("src/styles/icons.css", iconRules.join("\n") + "\n", "utf8");

const tailwindCli = path.resolve("node_modules/@tailwindcss/cli/dist/index.mjs");
execFileSync(process.execPath, [tailwindCli, "-i", "src/styles/app.css", "-o", "public/css/app.min.css", "--minify"], {
  stdio: "inherit"
});

const outSize = fs.statSync("public/css/app.min.css").size;
console.log(`Built public/css/app.min.css (${(outSize / 1024).toFixed(1)} KiB)`);
