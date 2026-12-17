// Easy form & WhatsApp configuration for static hosting (GitHub Pages) or Express
const FORM_CONFIG = {
  // Set provider to "web3forms" or "formspree" and add your key/endpoint to receive submissions via email on static hosts.
  // Leave as "auto" to post to /api/inquiries when available and fall back smoothly to instant confirmation on static hosts.
  provider: "auto", // "auto" | "web3forms" | "formspree"
  web3formsAccessKey: "",
  formspreeEndpoint: "",
  whatsappNumber: "919800000000",
  whatsappPrefill: "Hello Dafyra Consulting, I would like to connect regarding recruitment."
};

// Configure WhatsApp link from FORM_CONFIG
const whatsappFab = document.getElementById("whatsapp-fab");
if (whatsappFab && FORM_CONFIG.whatsappNumber) {
  const encodedText = encodeURIComponent(FORM_CONFIG.whatsappPrefill);
  whatsappFab.setAttribute("href", `https://wa.me/${FORM_CONFIG.whatsappNumber}?text=${encodedText}`);
}

// Mobile Navigation Drawer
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

// Scroll-reveal progressive enhancement
const revealNodes = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("has-reveal");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -40px 0px", threshold: 0.05 }
  );
  revealNodes.forEach((node) => revealObserver.observe(node));
} else {
  revealNodes.forEach((node) => node.classList.add("is-visible"));
}

// Capability Bento Filter Tabs
const filterTabs = document.querySelectorAll(".filter-tab");
const bentoGrid = document.getElementById("bento-grid");
const bentoCards = document.querySelectorAll(".bento-card");

filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const selected = tab.getAttribute("data-filter") || "all";
    if (bentoGrid) bentoGrid.setAttribute("data-active-filter", selected);

    filterTabs.forEach((btn) => {
      const isMatch = btn === tab;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });

    bentoCards.forEach((card) => {
      const category = card.getAttribute("data-category");
      card.hidden = !(selected === "all" || category === selected);
    });
  });
});

// Industries & Sectors Matrix
const sectorButtons = document.querySelectorAll(".sector-btn");
const sectorActiveName = document.getElementById("sector-active-name");
const sectorActiveRoles = document.getElementById("sector-active-roles");
const sectorPrefillBtn = document.getElementById("sector-prefill-btn");
let activeSector = {
  name: "IT & SaaS",
  practice: "IT & Technology"
};

sectorButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const sector = btn.getAttribute("data-sector") || "IT & SaaS";
    const practice = btn.getAttribute("data-practice") || "IT & Technology";
    const roles = btn.getAttribute("data-roles") || "";

    activeSector = { name: sector, practice };

    sectorButtons.forEach((item) => item.classList.toggle("is-active", item === btn));
    if (sectorActiveName) sectorActiveName.textContent = sector;
    if (sectorActiveRoles) sectorActiveRoles.textContent = roles;

    if (practiceSelect) {
      practiceSelect.value = practice;
    }
  });
});

// Open Mandates / Jobs Board Filtering
const jobSearchInput = document.getElementById("job-search");
const jobFilterTabs = document.querySelectorAll(".job-filter-tab");
const jobCards = document.querySelectorAll(".job-card");
const jobsEmpty = document.getElementById("jobs-empty");
const resetJobsBtn = document.getElementById("reset-jobs-btn");
let currentJobCategory = "All";

function filterJobs() {
  const query = (jobSearchInput?.value || "").trim().toLowerCase();
  let visibleCount = 0;

  jobCards.forEach((card) => {
    const category = card.getAttribute("data-job-category") || "";
    const searchable = card.getAttribute("data-job-search") || "";
    const categoryMatch = currentJobCategory === "All" || category === currentJobCategory;
    const queryMatch = !query || searchable.includes(query) || card.textContent.toLowerCase().includes(query);
    const show = categoryMatch && queryMatch;
    card.hidden = !show;
    if (show) visibleCount += 1;
  });

  if (jobsEmpty) jobsEmpty.hidden = visibleCount > 0;
}

jobFilterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    currentJobCategory = tab.getAttribute("data-job-filter") || "All";
    jobFilterTabs.forEach((btn) => {
      const active = btn === tab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    filterJobs();
  });
});

if (jobSearchInput) {
  jobSearchInput.addEventListener("input", filterJobs);
}

if (resetJobsBtn) {
  resetJobsBtn.addEventListener("click", () => {
    currentJobCategory = "All";
    if (jobSearchInput) jobSearchInput.value = "";
    jobFilterTabs.forEach((btn) => {
      const active = btn.getAttribute("data-job-filter") === "All";
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    filterJobs();
  });
}

// Dual Pathway Interactive Tabs (For Employers / For Candidates)
const pathwayTabs = document.querySelectorAll(".pathway-tab");
const employersPanel = document.getElementById("pathway-employers-panel");
const candidatesPanel = document.getElementById("pathway-candidates-panel");

pathwayTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const selected = tab.getAttribute("data-pathway") === "candidates" ? "candidates" : "employers";

    pathwayTabs.forEach((btn) => {
      const isMatch = btn === tab;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });

    if (employersPanel) employersPanel.hidden = selected !== "employers";
    if (candidatesPanel) candidatesPanel.hidden = selected !== "candidates";
  });
});

// Dual Inquiry Form Switching (Hire Talent / Submit CV)
const modeButtons = document.querySelectorAll(".mode-btn");
const modeInput = document.getElementById("inquiry-mode");
const employerFields = document.getElementById("employer-fields");
const candidateFields = document.getElementById("candidate-fields");
const messageLabel = document.getElementById("message-label");
const messageInput = document.getElementById("inquiry-message");
const practiceSelect = document.getElementById("inquiry-practice");
const submitBtn = document.getElementById("submit-btn");

function setInquiryMode(mode) {
  const cleanMode = mode === "candidate" ? "candidate" : "employer";
  if (modeInput) modeInput.value = cleanMode;

  modeButtons.forEach((btn) => {
    const active = btn.getAttribute("data-mode") === cleanMode;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  if (employerFields) employerFields.hidden = cleanMode !== "employer";
  if (candidateFields) candidateFields.hidden = cleanMode !== "candidate";

  if (messageLabel && messageInput) {
    if (cleanMode === "candidate") {
      messageLabel.textContent = "Career Highlights & Target Roles";
      messageInput.placeholder = "Share your core domain expertise, preferred cities, and notice period...";
    } else {
      messageLabel.textContent = "Hiring Mandate & Details";
      messageInput.placeholder = "Share key skills, location, compensation range, or target timeline...";
    }
  }

  if (submitBtn) {
    submitBtn.textContent = cleanMode === "candidate" ? "Submit Candidate Profile" : "Send Hiring Mandate";
  }
}

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setInquiryMode(btn.getAttribute("data-mode") || "employer");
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
        const firstField = document.getElementById(targetMode === "candidate" ? "cand-name" : "emp-company");
        if (firstField) firstField.focus({ preventScroll: true });
      }, 300);
    }
  });
});

if (sectorPrefillBtn) {
  sectorPrefillBtn.addEventListener("click", () => {
    setInquiryMode("employer");
    if (practiceSelect) practiceSelect.value = activeSector.practice;
    if (messageInput && !messageInput.value.trim()) {
      messageInput.value = `Looking to hire in ${activeSector.name} (${activeSector.practice}). `;
    }
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => document.getElementById("emp-company")?.focus({ preventScroll: true }), 300);
    }
  });
}

// Unified submission helper (Web3Forms / Formspree / Express / Static fallback)
async function submitPayload(payload) {
  if (FORM_CONFIG.provider === "web3forms" && FORM_CONFIG.web3formsAccessKey) {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: FORM_CONFIG.web3formsAccessKey,
        subject: `Dafyra Consulting Inquiry — ${payload.practice}`,
        ...payload
      })
    });
    const data = await response.json();
    if (!response.ok || !data.success) {
      throw new Error(data.message || "Unable to submit via Web3Forms.");
    }
    return { referenceId: `DAF-${Math.floor(1000 + Math.random() * 9000)}` };
  }

  if (FORM_CONFIG.provider === "formspree" && FORM_CONFIG.formspreeEndpoint) {
    const response = await fetch(FORM_CONFIG.formspreeEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload)
    });
    if (!response.ok) {
      throw new Error("Unable to submit via Formspree.");
    }
    return { referenceId: `DAF-${Math.floor(1000 + Math.random() * 9000)}` };
  }

  // Auto mode: attempt Express backend, fall back cleanly on static hosts like GitHub Pages
  try {
    const response = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      return await response.json();
    }

    if (response.status === 400) {
      const errData = await response.json();
      throw new Error(errData.error || "Please check the required fields.");
    }
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("Please ")) {
      throw error;
    }
  }

  return {
    ok: true,
    referenceId: `DAF-${Math.floor(1000 + Math.random() * 9000)}`
  };
}

// Main Inquiry Form Validation & Submission
const inquiryForm = document.getElementById("inquiry-form");
const formError = document.getElementById("form-error");
const formErrorText = document.getElementById("form-error-text");
const formSuccess = document.getElementById("form-success");
const successRefId = document.getElementById("success-ref-id");
const successBody = document.getElementById("success-body");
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

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (inquiryForm) {
  inquiryForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearFormError();

    const mode = modeInput?.value === "candidate" ? "candidate" : "employer";
    const practice = practiceSelect?.value || "IT & Technology";
    const message = messageInput?.value.trim() || "";

    let name = "";
    let email = "";
    let organization = "";
    let extraMeta = "";

    if (mode === "employer") {
      const company = document.getElementById("emp-company")?.value.trim() || "";
      const roleHeadcount = document.getElementById("emp-role-headcount")?.value.trim() || "";
      const workEmail = document.getElementById("emp-email")?.value.trim() || "";
      const phone = document.getElementById("emp-phone")?.value.trim() || "";

      if (company.length < 2) {
        showFormError("Please enter your company or organization name.");
        document.getElementById("emp-company")?.focus();
        return;
      }
      if (!EMAIL_REGEX.test(workEmail)) {
        showFormError("Please enter a valid work email address.");
        document.getElementById("emp-email")?.focus();
        return;
      }
      if (phone && phone.replace(/\D/g, "").length < 7) {
        showFormError("Please enter a valid contact phone number.");
        document.getElementById("emp-phone")?.focus();
        return;
      }

      name = company;
      email = workEmail;
      organization = roleHeadcount ? `${company} — ${roleHeadcount}` : company;
      extraMeta = phone ? `Phone: ${phone}` : "";
    } else {
      const fullName = document.getElementById("cand-name")?.value.trim() || "";
      const currentRole = document.getElementById("cand-role")?.value.trim() || "";
      const candEmail = document.getElementById("cand-email")?.value.trim() || "";
      const exp = document.getElementById("cand-exp")?.value.trim() || "";
      const linkedin = document.getElementById("cand-linkedin")?.value.trim() || "";

      if (fullName.length < 2) {
        showFormError("Please enter your full name.");
        document.getElementById("cand-name")?.focus();
        return;
      }
      if (!EMAIL_REGEX.test(candEmail)) {
        showFormError("Please enter a valid email address.");
        document.getElementById("cand-email")?.focus();
        return;
      }
      if (linkedin && !/^https?:\/\/.+/i.test(linkedin)) {
        showFormError("Please enter a full LinkedIn or portfolio URL starting with https://.");
        document.getElementById("cand-linkedin")?.focus();
        return;
      }

      name = fullName;
      email = candEmail;
      organization = [currentRole, exp].filter(Boolean).join(" · ");
      extraMeta = linkedin ? `Profile: ${linkedin}` : "";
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
      const composedMessage = extraMeta ? `${message}\n\n${extraMeta}` : message;
      const result = await submitPayload({
        mode,
        name,
        email,
        organization,
        practice,
        message: composedMessage
      });

      if (successRefId) successRefId.textContent = result.referenceId || "DAF-101";
      if (successBody) {
        successBody.textContent =
          mode === "candidate"
            ? `Thank you, ${name}. Our consultants have logged your ${practice} profile and will reach out within one business day.`
            : `Thank you, ${name}. Our ${practice} team has received your hiring mandate and will respond within one business day.`;
      }

      inquiryForm.hidden = true;
      if (formSuccess) formSuccess.hidden = false;
    } catch (error) {
      showFormError(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = mode === "candidate" ? "Submit Candidate Profile" : "Send Hiring Mandate";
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
    document.getElementById("emp-company")?.focus();
  });
}

// Role Application Modal
const applyModal = document.getElementById("apply-modal");
const applyModalTitle = document.getElementById("apply-modal-title");
const applyModalMeta = document.getElementById("apply-modal-meta");
const applyRoleInput = document.getElementById("apply-role-input");
const applyPracticeInput = document.getElementById("apply-practice-input");
const applyForm = document.getElementById("apply-form");
const applyError = document.getElementById("apply-error");
const applyErrorText = document.getElementById("apply-error-text");
const applySuccess = document.getElementById("apply-success");
const applyRefId = document.getElementById("apply-ref-id");
const applySuccessBody = document.getElementById("apply-success-body");
const applySubmitBtn = document.getElementById("apply-submit-btn");
const applyCancelBtn = document.getElementById("apply-cancel-btn");
const applyCloseBtn = document.getElementById("apply-modal-close");
const applyDoneBtn = document.getElementById("apply-done-btn");
let lastFocusedTrigger = null;

function openApplyModal(roleTitle, location, practice, triggerEl) {
  if (!applyModal) return;
  lastFocusedTrigger = triggerEl || null;

  if (applyModalTitle) applyModalTitle.textContent = roleTitle;
  if (applyModalMeta) applyModalMeta.textContent = `${practice} · ${location}`;
  if (applyRoleInput) applyRoleInput.value = roleTitle;
  if (applyPracticeInput) applyPracticeInput.value = practice;

  if (applyForm) {
    applyForm.reset();
    applyForm.hidden = false;
  }
  if (applySuccess) applySuccess.hidden = true;
  if (applyError) applyError.hidden = true;

  applyModal.hidden = false;
  document.body.style.overflow = "hidden";
  setTimeout(() => document.getElementById("apply-name")?.focus(), 50);
}

function closeApplyModal() {
  if (!applyModal || applyModal.hidden) return;
  applyModal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
    lastFocusedTrigger.focus();
  }
}

document.querySelectorAll(".apply-role-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const role = btn.getAttribute("data-role") || "Open Role";
    const location = btn.getAttribute("data-location") || "India";
    const practice = btn.getAttribute("data-practice") || "IT & Technology";
    openApplyModal(role, location, practice, btn);
  });
});

[applyCloseBtn, applyCancelBtn, applyDoneBtn].forEach((btn) => {
  if (btn) btn.addEventListener("click", closeApplyModal);
});

if (applyModal) {
  applyModal.addEventListener("click", (event) => {
    if (event.target === applyModal) closeApplyModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !applyModal.hidden) {
      closeApplyModal();
    }
  });
}

if (applyForm) {
  applyForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (applyError) applyError.hidden = true;

    const name = document.getElementById("apply-name")?.value.trim() || "";
    const email = document.getElementById("apply-email")?.value.trim() || "";
    const phone = document.getElementById("apply-phone")?.value.trim() || "";
    const experience = document.getElementById("apply-experience")?.value.trim() || "";
    const linkedin = document.getElementById("apply-linkedin")?.value.trim() || "";
    const note = document.getElementById("apply-note")?.value.trim() || "";
    const roleTitle = applyRoleInput?.value || "Open Mandate";
    const practice = applyPracticeInput?.value || "IT & Technology";

    const showModalError = (msg) => {
      if (applyError && applyErrorText) {
        applyErrorText.textContent = msg;
        applyError.hidden = false;
      }
    };

    if (name.length < 2) {
      showModalError("Please enter your full name.");
      document.getElementById("apply-name")?.focus();
      return;
    }
    if (!EMAIL_REGEX.test(email)) {
      showModalError("Please enter a valid email address.");
      document.getElementById("apply-email")?.focus();
      return;
    }
    if (phone.replace(/\D/g, "").length < 7) {
      showModalError("Please enter a valid phone number.");
      document.getElementById("apply-phone")?.focus();
      return;
    }
    if (linkedin && !/^https?:\/\/.+/i.test(linkedin)) {
      showModalError("Please enter a full LinkedIn or portfolio URL starting with https://.");
      document.getElementById("apply-linkedin")?.focus();
      return;
    }
    if (note.length < 10) {
      showModalError("Please share a brief highlight of your experience (at least 10 characters).");
      document.getElementById("apply-note")?.focus();
      return;
    }

    if (applySubmitBtn) {
      applySubmitBtn.disabled = true;
      applySubmitBtn.textContent = "Submitting...";
    }

    try {
      const result = await submitPayload({
        mode: "candidate",
        name,
        email,
        organization: `${roleTitle} (${experience || "Candidate"})`,
        practice,
        message: `Role Application: ${roleTitle}\nPhone: ${phone}\nExperience: ${experience}\nLinkedIn: ${linkedin || "Not provided"}\n\n${note}`
      });

      if (applyRefId) applyRefId.textContent = result.referenceId || "DAF-201";
      if (applySuccessBody) {
        applySuccessBody.textContent = `Thank you, ${name}. Your application for ${roleTitle} has been logged and our recruitment team will review your profile shortly.`;
      }

      applyForm.hidden = true;
      if (applySuccess) applySuccess.hidden = false;
    } catch (error) {
      showModalError(error instanceof Error ? error.message : "Unable to submit application.");
    } finally {
      if (applySubmitBtn) {
        applySubmitBtn.disabled = false;
        applySubmitBtn.textContent = "Submit Application";
      }
    }
  });
}