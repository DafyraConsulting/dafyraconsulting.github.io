// Configuration for FormSubmit and WhatsApp quick connect
const FORM_CONFIG = {
  formsubmitUrl: "https://formsubmit.co/dafyraconsulting@gmail.com",
  contactEmail: "dafyraconsulting@gmail.com",
  maxFileSizeBytes: 5 * 1024 * 1024, // 5 MB limit
  allowedExtensions: ["pdf", "doc", "docx"],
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

// CV / Resume File Upload Validation & Preview Helpers
function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function validateCvFile(file) {
  if (!file) return { valid: true };
  const ext = (file.name.split(".").pop() || "").toLowerCase();
  if (!FORM_CONFIG.allowedExtensions.includes(ext)) {
    return {
      valid: false,
      error: "Unsupported file format. Please upload a PDF, DOC, or DOCX resume."
    };
  }
  if (file.size > FORM_CONFIG.maxFileSizeBytes) {
    return {
      valid: false,
      error: "File size exceeds 5 MB. Please upload a PDF, DOC, or DOCX under 5 MB."
    };
  }
  return { valid: true };
}

function resetFileUpload(inputId) {
  const input = document.getElementById(inputId);
  const box = document.querySelector(`[data-upload-box="${inputId}"]`);
  if (!input || !box) return;
  input.value = "";
  const prompt = box.querySelector(".file-upload-prompt");
  const selectedRow = box.querySelector(".file-selected-row");
  const selectedName = box.querySelector(".file-selected-name");
  if (prompt) prompt.hidden = false;
  if (selectedRow) selectedRow.hidden = true;
  if (selectedName) selectedName.textContent = "";
}

function bindFileUpload(inputId, onError, clearError) {
  const input = document.getElementById(inputId);
  const box = document.querySelector(`[data-upload-box="${inputId}"]`);
  if (!input || !box) return;

  const prompt = box.querySelector(".file-upload-prompt");
  const selectedRow = box.querySelector(".file-selected-row");
  const selectedName = box.querySelector(".file-selected-name");
  const removeBtn = box.querySelector(`[data-clear-file="${inputId}"]`);

  input.addEventListener("change", () => {
    clearError();
    const file = input.files && input.files[0];
    if (!file) {
      resetFileUpload(inputId);
      return;
    }

    const check = validateCvFile(file);
    if (!check.valid) {
      resetFileUpload(inputId);
      onError(check.error, false);
      return;
    }

    if (selectedName) selectedName.textContent = `${file.name} (${formatFileSize(file.size)})`;
    if (prompt) prompt.hidden = true;
    if (selectedRow) selectedRow.hidden = false;
  });

  if (removeBtn) {
    removeBtn.addEventListener("click", () => {
      clearError();
      resetFileUpload(inputId);
    });
  }
}

// Dual Inquiry Form Switching (Hire Talent / Submit CV)
const modeButtons = document.querySelectorAll(".mode-btn");
const modeInput = document.getElementById("inquiry-mode");
const subjectInput = document.getElementById("inquiry-subject");
const employerFields = document.getElementById("employer-fields");
const candidateFields = document.getElementById("candidate-fields");
const messageLabel = document.getElementById("message-label");
const messageInput = document.getElementById("inquiry-message");
const practiceSelect = document.getElementById("inquiry-practice");
const submitBtn = document.getElementById("submit-btn");

function setInquiryMode(mode) {
  const cleanMode = mode === "candidate" ? "candidate" : "employer";
  if (modeInput) modeInput.value = cleanMode;
  if (subjectInput) {
    subjectInput.value =
      cleanMode === "candidate" ? "New Candidate CV Submission" : "New Dafyra Consulting Inquiry";
  }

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

// FormSubmit multipart/form-data submission (supports file attachments without /ajax/ or manual Content-Type)
async function submitToFormSubmit(formData) {
  const response = await fetch(FORM_CONFIG.formsubmitUrl, {
    method: "POST",
    body: formData
  });

  if (!response.ok) {
    throw new Error("We could not send your submission automatically right now.");
  }

  return {
    referenceId: `DAF-${Math.floor(1000 + Math.random() * 9000)}`
  };
}

// Main Inquiry Form Validation & Submission
const inquiryForm = document.getElementById("inquiry-form");
const formError = document.getElementById("form-error");
const formErrorText = document.getElementById("form-error-text");
const formErrorMailto = document.getElementById("form-error-mailto");
const formSuccess = document.getElementById("form-success");
const successRefId = document.getElementById("success-ref-id");
const successBody = document.getElementById("success-body");
const resetFormBtn = document.getElementById("reset-form-btn");

function showFormError(message, showMailto = false) {
  if (!formError || !formErrorText) return;
  formErrorText.textContent = message;
  if (formErrorMailto) formErrorMailto.hidden = !showMailto;
  formError.hidden = false;
}

function clearFormError() {
  if (!formError) return;
  formError.hidden = true;
  if (formErrorMailto) formErrorMailto.hidden = true;
}

bindFileUpload("cand-cv", showFormError, clearFormError);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (inquiryForm) {
  inquiryForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearFormError();

    const mode = modeInput?.value === "candidate" ? "candidate" : "employer";
    const practice = practiceSelect?.value || "IT & Technology";
    const message = messageInput?.value.trim() || "";
    const formData = new FormData();

    formData.append("_captcha", "false");
    formData.append("inquiry_type", mode === "candidate" ? "Candidate Profile / CV" : "Employer Hiring Mandate");
    formData.append("practice", practice);

    let displayName = "";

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

      displayName = company;
      formData.append("_subject", `New Dafyra Consulting Inquiry — ${company}`);
      formData.append("company", company);
      formData.append("role_headcount", roleHeadcount || "Not specified");
      formData.append("email", workEmail);
      formData.append("phone", phone || "Not provided");
    } else {
      const fullName = document.getElementById("cand-name")?.value.trim() || "";
      const currentRole = document.getElementById("cand-role")?.value.trim() || "";
      const candEmail = document.getElementById("cand-email")?.value.trim() || "";
      const exp = document.getElementById("cand-exp")?.value.trim() || "";
      const linkedin = document.getElementById("cand-linkedin")?.value.trim() || "";
      const cvInput = document.getElementById("cand-cv");
      const cvFile = cvInput?.files && cvInput.files[0];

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

      const fileCheck = validateCvFile(cvFile);
      if (!fileCheck.valid) {
        showFormError(fileCheck.error);
        return;
      }

      displayName = fullName;
      formData.append("_subject", `New Candidate CV Submission — ${fullName}`);
      formData.append("name", fullName);
      formData.append("email", candEmail);
      formData.append("current_role", currentRole || "Not specified");
      formData.append("experience", exp || "Not specified");
      formData.append("linkedin", linkedin || "Not provided");
      if (cvFile) {
        formData.append("attachment", cvFile, cvFile.name);
      }
    }

    if (message.length < 10) {
      showFormError("Please include a short note about your inquiry (at least 10 characters).");
      messageInput?.focus();
      return;
    }

    formData.append("message", message);

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
    }

    try {
      const result = await submitToFormSubmit(formData);

      if (successRefId) successRefId.textContent = result.referenceId;
      if (successBody) {
        successBody.textContent =
          mode === "candidate"
            ? `Thank you, ${displayName}. Your ${practice} profile and resume have been sent to ${FORM_CONFIG.contactEmail} and our team will reach out within one business day.`
            : `Thank you, ${displayName}. Your ${practice} hiring mandate has been sent to ${FORM_CONFIG.contactEmail} and our team will respond within one business day.`;
      }

      inquiryForm.hidden = true;
      if (formSuccess) formSuccess.hidden = false;
    } catch (_error) {
      showFormError(
        "Unable to send automatically right now. Please email your details directly:",
        true
      );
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
    resetFileUpload("cand-cv");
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
const applySubjectInput = document.getElementById("apply-subject");
const applyForm = document.getElementById("apply-form");
const applyError = document.getElementById("apply-error");
const applyErrorText = document.getElementById("apply-error-text");
const applyErrorMailto = document.getElementById("apply-error-mailto");
const applySuccess = document.getElementById("apply-success");
const applyRefId = document.getElementById("apply-ref-id");
const applySuccessBody = document.getElementById("apply-success-body");
const applySubmitBtn = document.getElementById("apply-submit-btn");
const applyCancelBtn = document.getElementById("apply-cancel-btn");
const applyCloseBtn = document.getElementById("apply-modal-close");
const applyDoneBtn = document.getElementById("apply-done-btn");
let lastFocusedTrigger = null;

function showModalError(message, showMailto = false) {
  if (!applyError || !applyErrorText) return;
  applyErrorText.textContent = message;
  if (applyErrorMailto) applyErrorMailto.hidden = !showMailto;
  applyError.hidden = false;
}

function clearModalError() {
  if (!applyError) return;
  applyError.hidden = true;
  if (applyErrorMailto) applyErrorMailto.hidden = true;
}

bindFileUpload("apply-cv", showModalError, clearModalError);

function openApplyModal(roleTitle, location, practice, triggerEl) {
  if (!applyModal) return;
  lastFocusedTrigger = triggerEl || null;

  if (applyModalTitle) applyModalTitle.textContent = roleTitle;
  if (applyModalMeta) applyModalMeta.textContent = `${practice} · ${location}`;
  if (applyRoleInput) applyRoleInput.value = roleTitle;
  if (applyPracticeInput) applyPracticeInput.value = practice;
  if (applySubjectInput) applySubjectInput.value = `New Candidate CV Submission — ${roleTitle}`;

  if (applyForm) {
    applyForm.reset();
    resetFileUpload("apply-cv");
    applyForm.hidden = false;
  }
  if (applySuccess) applySuccess.hidden = true;
  clearModalError();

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
    clearModalError();

    const name = document.getElementById("apply-name")?.value.trim() || "";
    const email = document.getElementById("apply-email")?.value.trim() || "";
    const phone = document.getElementById("apply-phone")?.value.trim() || "";
    const experience = document.getElementById("apply-experience")?.value.trim() || "";
    const linkedin = document.getElementById("apply-linkedin")?.value.trim() || "";
    const note = document.getElementById("apply-note")?.value.trim() || "";
    const roleTitle = applyRoleInput?.value || "Open Mandate";
    const practice = applyPracticeInput?.value || "IT & Technology";
    const cvInput = document.getElementById("apply-cv");
    const cvFile = cvInput?.files && cvInput.files[0];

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

    const fileCheck = validateCvFile(cvFile);
    if (!fileCheck.valid) {
      showModalError(fileCheck.error);
      return;
    }

    if (note.length < 10) {
      showModalError("Please share a brief highlight of your experience (at least 10 characters).");
      document.getElementById("apply-note")?.focus();
      return;
    }

    const formData = new FormData();
    formData.append("_subject", `New Candidate CV Submission — ${roleTitle}`);
    formData.append("_captcha", "false");
    formData.append("role_applied", roleTitle);
    formData.append("practice", practice);
    formData.append("name", name);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("experience", experience || "Not specified");
    formData.append("linkedin", linkedin || "Not provided");
    formData.append("message", note);
    if (cvFile) {
      formData.append("attachment", cvFile, cvFile.name);
    }

    if (applySubmitBtn) {
      applySubmitBtn.disabled = true;
      applySubmitBtn.textContent = "Submitting...";
    }

    try {
      const result = await submitToFormSubmit(formData);

      if (applyRefId) applyRefId.textContent = result.referenceId;
      if (applySuccessBody) {
        applySuccessBody.textContent = `Thank you, ${name}. Your application for ${roleTitle} has been sent to ${FORM_CONFIG.contactEmail} and our recruitment team will review your profile shortly.`;
      }

      applyForm.hidden = true;
      if (applySuccess) applySuccess.hidden = false;
    } catch (_error) {
      showModalError(
        `Unable to submit automatically right now. Please email your CV for ${roleTitle} directly:`,
        true
      );
    } finally {
      if (applySubmitBtn) {
        applySubmitBtn.disabled = false;
        applySubmitBtn.textContent = "Submit Application";
      }
    }
  });
}