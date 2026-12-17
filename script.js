const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.getElementById("nav-links");

function setMenuOpen(open) {
  if (!menuToggle || !navLinks) return;
  navLinks.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.contains("is-open");
    setMenuOpen(!isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });
}

// Dynamic copyright year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Practice area filter tabs
const filterTabs = document.querySelectorAll(".filter-tab");
const bentoGrid = document.getElementById("bento-grid");
const bentoCards = document.querySelectorAll(".bento-card");

filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const selected = tab.getAttribute("data-filter") || "all";

    if (bentoGrid) {
      bentoGrid.setAttribute("data-active-filter", selected);
    }

    filterTabs.forEach((btn) => {
      const isMatch = btn === tab;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });

    bentoCards.forEach((card) => {
      const category = card.getAttribute("data-category");
      const visible = selected === "all" || category === selected;
      card.hidden = !visible;
    });
  });
});

// Consultation form mode switching & pre-fill helpers
const modeButtons = document.querySelectorAll(".mode-btn");
const modeInput = document.getElementById("inquiry-mode");
const orgLabel = document.getElementById("org-label");
const orgInput = document.getElementById("inquiry-org");
const messageLabel = document.getElementById("message-label");
const messageInput = document.getElementById("inquiry-message");
const practiceSelect = document.getElementById("inquiry-practice");

function setInquiryMode(mode) {
  const cleanMode = mode === "candidate" ? "candidate" : "employer";
  if (modeInput) modeInput.value = cleanMode;

  modeButtons.forEach((btn) => {
    const active = btn.getAttribute("data-mode") === cleanMode;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  if (orgLabel && orgInput) {
    if (cleanMode === "candidate") {
      orgLabel.textContent = "Current Role & Organization";
      orgInput.placeholder = "e.g. Senior Product Manager, Acme Corp";
    } else {
      orgLabel.textContent = "Company / Organization";
      orgInput.placeholder = "e.g. Northstar Systems";
    }
  }

  if (messageLabel && messageInput) {
    if (cleanMode === "candidate") {
      messageLabel.textContent = "Experience & Target Roles";
      messageInput.placeholder = "Share your core domain expertise, target role level, and availability...";
    } else {
      messageLabel.textContent = "Hiring Mandate & Role Details";
      messageInput.placeholder = "Share the role title, key skills, headcount, or target timeline...";
    }
  }
}

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const mode = btn.getAttribute("data-mode") || "employer";
    setInquiryMode(mode);
  });
});

document.querySelectorAll("[data-set-mode]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const targetMode = trigger.getAttribute("data-set-mode") || "employer";
    setInquiryMode(targetMode);

    const practice = trigger.getAttribute("data-select-practice");
    if (practice && practiceSelect) {
      practiceSelect.value = practice;
    }

    const contactSection = document.getElementById("contact");
    if (contactSection && trigger.tagName === "BUTTON") {
      contactSection.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        const nameField = document.getElementById("inquiry-name");
        if (nameField) nameField.focus({ preventScroll: true });
      }, 300);
    }
  });
});

// Form validation and submission
const inquiryForm = document.getElementById("inquiry-form");
const formError = document.getElementById("form-error");
const formErrorText = document.getElementById("form-error-text");
const formSuccess = document.getElementById("form-success");
const successRefId = document.getElementById("success-ref-id");
const successBody = document.getElementById("success-body");
const submitBtn = document.getElementById("submit-btn");
const resetFormBtn = document.getElementById("reset-form-btn");

function showFormError(message) {
  if (!formError || !formErrorText) return;
  formErrorText.textContent = message;
  formError.hidden = false;
}

function clearFormError() {
  if (!formError) return;
  formError.hidden = true;
}

if (inquiryForm) {
  inquiryForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearFormError();

    const name = document.getElementById("inquiry-name")?.value.trim() || "";
    const email = document.getElementById("inquiry-email")?.value.trim() || "";
    const organization = orgInput?.value.trim() || "";
    const practice = practiceSelect?.value || "IT & Technology";
    const message = messageInput?.value.trim() || "";
    const mode = modeInput?.value || "employer";

    if (name.length < 2) {
      showFormError("Please enter your full name.");
      document.getElementById("inquiry-name")?.focus();
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFormError("Please enter a valid email address.");
      document.getElementById("inquiry-email")?.focus();
      return;
    }

    if (message.length < 10) {
      showFormError("Please include a short note about your inquiry (at least 10 characters).");
      messageInput?.focus();
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
    }

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, name, email, organization, practice, message })
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error || "Unable to submit your inquiry right now.");
      }

      if (successRefId) successRefId.textContent = payload.referenceId;
      if (successBody) {
        successBody.textContent =
          mode === "candidate"
            ? `Thank you, ${payload.summary.name}. Our consultants have logged your ${payload.summary.practice} profile inquiry and will follow up within one business day.`
            : `Thank you, ${payload.summary.name}. Our ${payload.summary.practice} team has received your hiring brief and will respond within one business day.`;
      }

      inquiryForm.hidden = true;
      if (formSuccess) formSuccess.hidden = false;
    } catch (error) {
      showFormError(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Inquiry";
      }
    }
  });
}

if (resetFormBtn && inquiryForm && formSuccess) {
  resetFormBtn.addEventListener("click", () => {
    inquiryForm.reset();
    setInquiryMode("employer");
    clearFormError();
    formSuccess.hidden = true;
    inquiryForm.hidden = false;
    document.getElementById("inquiry-name")?.focus();
  });
}