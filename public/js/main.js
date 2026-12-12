document.addEventListener("DOMContentLoaded", () => {
  // 0. Recover any image that hit a transient proxy/warmup error or stale cache
  document.querySelectorAll("img").forEach((img) => {
    const retryLoad = () => {
      if (img.dataset.retried) return;
      img.dataset.retried = "1";
      const src = img.getAttribute("src");
      if (!src || src.startsWith("data:")) return;
      const sep = src.includes("?") ? "&" : "?";
      img.setAttribute("src", `${src}${sep}t=${Date.now()}`);
    };
    img.addEventListener("error", retryLoad);
    if (img.complete && img.naturalWidth === 0) {
      retryLoad();
    }
  });

  // 1. Mobile Navigation Drawer
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");
  const mobileIconOpen = document.getElementById("mobile-icon-open");
  const mobileIconClose = document.getElementById("mobile-icon-close");

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener("click", () => {
      const expanded = mobileToggle.getAttribute("aria-expanded") === "true";
      mobileToggle.setAttribute("aria-expanded", String(!expanded));
      mobileDrawer.classList.toggle("hidden", expanded);
      if (mobileIconOpen && mobileIconClose) {
        mobileIconOpen.classList.toggle("hidden", !expanded);
        mobileIconClose.classList.toggle("hidden", expanded);
      }
    });
  }

  // Mobile submenu toggles
  document.querySelectorAll("[data-mobile-submenu-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-mobile-submenu-btn");
      const panel = document.getElementById(targetId);
      const chevron = btn.querySelector("[data-chevron]");
      if (panel) {
        const isHidden = panel.classList.contains("hidden");
        panel.classList.toggle("hidden", !isHidden);
        btn.setAttribute("aria-expanded", String(isHidden));
        if (chevron) {
          chevron.classList.toggle("rotate-180", isHidden);
        }
      }
    });
  });

  // 2. Desktop Dropdown Keyboard & Click Support
  document.querySelectorAll("[data-dropdown-toggle]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const parent = btn.closest(".nav-dropdown-parent");
      if (!parent) return;
      const isOpen = parent.classList.contains("is-open");
      document.querySelectorAll(".nav-dropdown-parent.is-open").forEach((el) => el.classList.remove("is-open"));
      if (!isOpen) {
        e.preventDefault();
        parent.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      } else {
        btn.setAttribute("aria-expanded", "false");
      }
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-dropdown-parent")) {
      document.querySelectorAll(".nav-dropdown-parent.is-open").forEach((el) => {
        el.classList.remove("is-open");
        const t = el.querySelector("[data-dropdown-toggle]");
        if (t) t.setAttribute("aria-expanded", "false");
      });
    }
  });

  // 3. FAQ Accordions
  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const panelId = trigger.getAttribute("aria-controls");
      const panel = document.getElementById(panelId);
      if (!panel) return;
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";

      // Close sibling items inside same faq-group for clean single-open behavior
      const group = trigger.closest(".faq-group");
      if (group && !isExpanded) {
        group.querySelectorAll(".faq-trigger[aria-expanded='true']").forEach((other) => {
          other.setAttribute("aria-expanded", "false");
          const otherPanel = document.getElementById(other.getAttribute("aria-controls"));
          if (otherPanel) otherPanel.classList.add("hidden");
        });
      }

      trigger.setAttribute("aria-expanded", String(!isExpanded));
      panel.classList.toggle("hidden", isExpanded);
    });
  });

  // 4. Contact & Quote Form Tabs + Client-side Validation
  const tabButtons = document.querySelectorAll("[data-form-tab]");
  const tabPanels = document.querySelectorAll("[data-form-panel]");

  if (tabButtons.length > 0 && tabPanels.length > 0) {
    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-form-tab");
        tabButtons.forEach((b) => {
          const active = b.getAttribute("data-form-tab") === target;
          b.setAttribute("aria-selected", String(active));
          b.classList.toggle("bg-white", active);
          b.classList.toggle("text-[#1A232E]", active);
          b.classList.toggle("shadow-sm", active);
          b.classList.toggle("text-slate-600", !active);
        });
        tabPanels.forEach((panel) => {
          panel.classList.toggle("hidden", panel.getAttribute("data-form-panel") !== target);
        });
      });
    });
  }

  // File attachment count feedback
  document.querySelectorAll("input[type='file'][data-photo-input]").forEach((input) => {
    input.addEventListener("change", () => {
      const labelEl = input.closest("div")?.querySelector("[data-photo-status]");
      if (!labelEl) return;
      if (!input.files || input.files.length === 0) {
        labelEl.textContent = "Optional: Attach up to 5 photos (JPG, PNG, WebP, max 3 MB each)";
        return;
      }
      if (input.files.length > 5) {
        labelEl.textContent = "Maximum 5 images allowed — only the first 5 will be included.";
        return;
      }
      const names = Array.from(input.files).map((f) => f.name).join(", ");
      labelEl.textContent = `${input.files.length} file(s) selected: ${names}`;
    });
  });

  // Form validation + immediate WhatsApp redirect on submit
  document.querySelectorAll("form[data-validated-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const errorBox = form.querySelector("[data-form-error]");
      const statusBox = form.querySelector("[data-whatsapp-status]");
      const honeypotInput = form.querySelector("[name='website_url']");
      const nameInput = form.querySelector("[name='name']");
      const phoneInput = form.querySelector("[name='phone']");
      const emailInput = form.querySelector("[name='email']");
      const addressInput = form.querySelector("[name='address']");
      const locationInput = form.querySelector("[name='location']");
      const serviceInput = form.querySelector("[name='service']");
      const dateInput = form.querySelector("[name='preferredDate']");
      const timeChecked = form.querySelector("[name='arrivalWindow']:checked") || form.querySelector("[name='arrivalWindow']");
      const msgInput = form.querySelector("[name='message']");
      const photoInput = form.querySelector("input[type='file'][name='photos']");

      if (honeypotInput && honeypotInput.value.trim().length > 0) {
        return;
      }

      const errors = [];
      const nameVal = nameInput ? nameInput.value.trim() : "";
      const phoneVal = phoneInput ? phoneInput.value.trim() : "";
      const emailVal = emailInput ? emailInput.value.trim() : "";
      const addressVal = addressInput ? addressInput.value.trim() : "";
      const locationVal = locationInput ? locationInput.value.trim() : "";
      const serviceVal = serviceInput ? serviceInput.value.trim() : "Plumbing Services";
      const dateVal = dateInput ? dateInput.value.trim() : "";
      const timeVal = timeChecked ? timeChecked.value.trim() : "";
      const msgVal = msgInput ? msgInput.value.trim() : "";

      if (nameInput && nameVal.length < 2) {
        errors.push("Please enter your full name.");
      }
      if (phoneInput) {
        const digits = phoneVal.replace(/\D/g, "");
        if (digits.length < 10) {
          errors.push("Please provide a valid 10-digit phone number.");
        }
      }
      if (emailInput && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        errors.push("Please enter a valid email address.");
      }
      if (addressInput && addressInput.hasAttribute("required") && addressVal.length < 3) {
        errors.push("Please enter your property street address.");
      }
      if (msgInput && msgVal.length < 3) {
        errors.push("Please describe how we can help.");
      }

      if (errors.length > 0) {
        if (statusBox) statusBox.classList.add("hidden");
        if (errorBox) {
          errorBox.textContent = errors.join(" ");
          errorBox.classList.remove("hidden");
        }
        return;
      }

      if (errorBox) {
        errorBox.classList.add("hidden");
      }

      const fullAddress = [addressVal, locationVal].filter(Boolean).join(", ") || "Not specified";
      const photoNames = photoInput && photoInput.files && photoInput.files.length > 0
        ? Array.from(photoInput.files).slice(0, 5).map((f) => f.name).join(", ")
        : "";

      const detailParts = [msgVal];
      if (photoNames) {
        detailParts.push(`Attached Photos: ${photoNames}`);
      }

      const whatsappLines = [
        "Hello! I would like to book a plumbing service.",
        `Name: ${nameVal}`,
        `Phone: ${phoneVal}`,
        `Email: ${emailVal}`,
        `Service Required: ${serviceVal || "Plumbing Services"}`,
        `Preferred Date: ${dateVal || "Flexible / As soon as possible"}`,
        `Preferred Time: ${timeVal || "ASAP / Flexible"}`,
        `Property Address: ${fullAddress}`,
        `Additional Details: ${detailParts.join(" | ")}`,
        "",
        "Please contact me to confirm my appointment."
      ];

      const whatsappBase = form.getAttribute("data-whatsapp-url") || "https://wa.me/17806046878";
      const whatsappUrl = `${whatsappBase}?text=${encodeURIComponent(whatsappLines.join("\n"))}`;

      // Save lead to backend asynchronously without blocking or redirecting to a thank-you page
      try {
        fetch(form.getAttribute("action") || "/booking", {
          method: "POST",
          body: new FormData(form)
        }).catch(() => {});
      } catch (_err) {}

      if (statusBox) {
        statusBox.textContent = "";
        const textSpan = document.createElement("span");
        textSpan.textContent = "Opening WhatsApp with your booking details...";
        const actionLink = document.createElement("a");
        actionLink.href = whatsappUrl;
        actionLink.target = "_blank";
        actionLink.rel = "noopener noreferrer";
        actionLink.className = "font-bold text-[#027EC8] underline whitespace-nowrap";
        actionLink.textContent = "Open WhatsApp Now →";
        statusBox.appendChild(textSpan);
        statusBox.appendChild(actionLink);
        statusBox.classList.remove("hidden");
      }

      let isInIframe = false;
      try {
        isInIframe = window.self !== window.top;
      } catch (_err) {
        isInIframe = true;
      }

      if (isInIframe) {
        const tempLink = document.createElement("a");
        tempLink.href = whatsappUrl;
        tempLink.target = "_blank";
        tempLink.rel = "noopener noreferrer";
        document.body.appendChild(tempLink);
        tempLink.click();
        tempLink.remove();
      } else {
        window.location.assign(whatsappUrl);
      }
    });
  });

  // 5. Floating Scroll-to-Top Button
  const scrollToTopBtn = document.getElementById("scroll-to-top");
  if (scrollToTopBtn) {
    scrollToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
