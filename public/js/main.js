document.addEventListener("DOMContentLoaded", () => {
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

  // 4. Testimonial Carousel Controls (smooth horizontal scroll / step)
  const track = document.getElementById("reviews-track");
  const prevBtn = document.getElementById("reviews-prev");
  const nextBtn = document.getElementById("reviews-next");

  if (track && prevBtn && nextBtn) {
    const scrollStep = () => {
      const card = track.querySelector("[data-review-card]");
      return card ? card.getBoundingClientRect().width + 16 : 300;
    };
    prevBtn.addEventListener("click", () => {
      track.scrollBy({ left: -scrollStep(), behavior: "smooth" });
    });
    nextBtn.addEventListener("click", () => {
      track.scrollBy({ left: scrollStep(), behavior: "smooth" });
    });
  }

  // 5. Sticky Bottom Bar & Chatbot Offset Coordination
  const stickyBar = document.getElementById("sticky-bottom-bar");
  const stickyClose = document.getElementById("sticky-bar-close");
  const chatToggle = document.getElementById("chat-toggle");
  const chatWindow = document.getElementById("chat-window");

  function syncChatOffset(barVisible) {
    if (chatToggle) {
      chatToggle.style.bottom = barVisible ? "3.75rem" : "1.5rem";
    }
    if (chatWindow) {
      chatWindow.style.bottom = barVisible ? "8.25rem" : "6rem";
    }
  }

  if (stickyBar) {
    const dismissed = sessionStorage.getItem("toko_sticky_dismissed") === "1";
    if (dismissed) {
      stickyBar.classList.add("hidden");
      syncChatOffset(false);
    } else {
      syncChatOffset(true);
    }

    if (stickyClose) {
      stickyClose.addEventListener("click", () => {
        stickyBar.classList.add("hidden");
        sessionStorage.setItem("toko_sticky_dismissed", "1");
        syncChatOffset(false);
      });
    }
  }

  // 6. Contact & Quote Form Tabs + Client-side Validation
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

  // Form validation feedback before submit
  document.querySelectorAll("form[data-validated-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      const errorBox = form.querySelector("[data-form-error]");
      const nameInput = form.querySelector("[name='name']");
      const phoneInput = form.querySelector("[name='phone']");
      const emailInput = form.querySelector("[name='email']");
      const msgInput = form.querySelector("[name='message']");
      const errors = [];

      if (nameInput && nameInput.value.trim().length < 2) {
        errors.push("Please enter your full name.");
      }
      if (phoneInput) {
        const digits = phoneInput.value.replace(/\D/g, "");
        if (digits.length < 10) {
          errors.push("Please provide a valid 10-digit phone number.");
        }
      }
      if (emailInput && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
        errors.push("Please enter a valid email address.");
      }
      if (msgInput && msgInput.value.trim().length < 5) {
        errors.push("Please describe how we can help.");
      }

      if (errors.length > 0) {
        e.preventDefault();
        if (errorBox) {
          errorBox.textContent = errors.join(" ");
          errorBox.classList.remove("hidden");
        }
      } else if (errorBox) {
        errorBox.classList.add("hidden");
      }
    });
  });
});
