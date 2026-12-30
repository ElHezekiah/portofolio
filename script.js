document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "myporto_draft_v2";

  const SOCIAL_ICONS = {
    github: `
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.41-4.04-1.41-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"/>
      </svg>`,
    linkedin: `
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/>
      </svg>`,
    instagram: `
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z"/>
      </svg>`,
  };

  function normalizeUrl(rawValue) {
    if (!rawValue) return "";
    const trimmed = rawValue.trim();
    if (!trimmed) return "";

    const withProtocol = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;

    try {
      const parsed = new URL(withProtocol);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") {
        return parsed.href;
      }
      return "";
    } catch {
      return "";
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function readSavedDraft() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  function appendSocialIcons(container, draftOrInputs) {
    if (!container) return;

    const links = [
      {
        key: "github",
        label: "GitHub",
        url: normalizeUrl(draftOrInputs.github),
      },
      {
        key: "linkedin",
        label: "LinkedIn",
        url: normalizeUrl(draftOrInputs.linkedin),
      },
      {
        key: "instagram",
        label: "Instagram",
        url: normalizeUrl(draftOrInputs.instagram),
      },
    ].filter((item) => item.url);

    container.innerHTML = "";
    links.forEach((item) => {
      const anchor = document.createElement("a");
      anchor.href = item.url;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.className = "social-icon-link";
      anchor.setAttribute("aria-label", item.label);
      anchor.title = `${item.label} — ${item.url}`;
      anchor.innerHTML = SOCIAL_ICONS[item.key];
      container.appendChild(anchor);
    });
  }

  // 1. Nandai menu navigasi yang sedang aktif (jalan di semua halaman)
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".ul1 a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.setAttribute("aria-current", "page");
      link.classList.add("is-active");
    }
  });

  // 2. Logika halaman creating.html
  const inputName = document.getElementById("inputName");
  if (inputName) {
    const inputRole = document.getElementById("inputRole");
    const inputBio = document.getElementById("inputBio");
    const inputProject = document.getElementById("inputProject");

    const inputGithub = document.getElementById("inputGithub");
    const inputLinkedin = document.getElementById("inputLinkedin");
    const inputInstagram = document.getElementById("inputInstagram");

    const previewName = document.getElementById("previewName");
    const previewRole = document.getElementById("previewRole");
    const previewBio = document.getElementById("previewBio");
    const previewProject = document.getElementById("previewProject");
    const previewSocials = document.getElementById("previewSocials");

    const progressBar = document.getElementById("progressBar");
    const checkboxes = document.querySelectorAll('#checklist input[type="checkbox"]');

    const fillSampleBtn = document.getElementById("fillSampleBtn");
    const copySummaryBtn = document.getElementById("copySummaryBtn");
    const clearDraftBtn = document.getElementById("clearDraftBtn");

    function getSocialItems() {
      return [
        { key: "github", label: "GitHub", url: normalizeUrl(inputGithub?.value) },
        { key: "linkedin", label: "LinkedIn", url: normalizeUrl(inputLinkedin?.value) },
        { key: "instagram", label: "Instagram", url: normalizeUrl(inputInstagram?.value) },
      ].filter((item) => item.url);
    }

    function updatePreview() {
      previewName.textContent = inputName.value.trim() || "Your Name";
      previewRole.textContent = inputRole.value.trim() || "Target Role";
      previewBio.textContent =
        inputBio.value.trim() || "Your short summary will appear here as you type.";
      previewProject.textContent =
        inputProject.value.trim() ||
        "Add a project to showcase what you can build.";

      appendSocialIcons(previewSocials, {
        github: inputGithub?.value,
        linkedin: inputLinkedin?.value,
        instagram: inputInstagram?.value,
      });
    }

    function updateProgress() {
      const total = checkboxes.length;
      const checked = Array.from(checkboxes).filter((cb) => cb.checked).length;
      const percent = total ? Math.round((checked / total) * 100) : 0;
      if (progressBar) {
        progressBar.style.width = `${percent}%`;
      }
    }

    function saveDraft() {
      const checkedSteps = Array.from(checkboxes)
        .filter((cb) => cb.checked)
        .map((cb) => cb.dataset.step);

      const data = {
        name: inputName.value,
        role: inputRole ? inputRole.value : "",
        bio: inputBio ? inputBio.value : "",
        project: inputProject ? inputProject.value : "",
        github: inputGithub ? inputGithub.value : "",
        linkedin: inputLinkedin ? inputLinkedin.value : "",
        instagram: inputInstagram ? inputInstagram.value : "",
        checkedSteps,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }

    function loadDraft() {
      const data = readSavedDraft();
      if (!data) return;

      inputName.value = data.name || "";
      if (inputRole) inputRole.value = data.role || "";
      if (inputBio) inputBio.value = data.bio || "";
      if (inputProject) inputProject.value = data.project || "";
      if (inputGithub) inputGithub.value = data.github || "";
      if (inputLinkedin) inputLinkedin.value = data.linkedin || "";
      if (inputInstagram) inputInstagram.value = data.instagram || "";

      const steps = Array.isArray(data.checkedSteps) ? data.checkedSteps : [];
      checkboxes.forEach((cb) => {
        cb.checked = steps.includes(cb.dataset.step);
      });
    }

    const formFields = [
      inputName,
      inputRole,
      inputBio,
      inputProject,
      inputGithub,
      inputLinkedin,
      inputInstagram,
    ].filter(Boolean);

    formFields.forEach((field) => {
      field.addEventListener("input", () => {
        updatePreview();
        saveDraft();
      });
    });

    checkboxes.forEach((cb) => {
      cb.addEventListener("change", () => {
        updateProgress();
        saveDraft();
      });
    });

    if (fillSampleBtn) {
      fillSampleBtn.addEventListener("click", () => {
        inputName.value = "Mikael Jordan";
        if (inputRole) inputRole.value = "Junior Frontend Developer";
        if (inputBio) {
          inputBio.value =
            "Computer Engineering student passionate about building clean, responsive websites with HTML, CSS, and JavaScript.";
        }
        if (inputProject) {
          inputProject.value =
            "MYPORTO — Interactive portfolio builder & guide for fresh graduates.";
        }
        if (inputGithub) inputGithub.value = "https://github.com/mikaeljordan";
        if (inputLinkedin) {
          inputLinkedin.value = "https://linkedin.com/in/mikaeljordan";
        }
        if (inputInstagram) {
          inputInstagram.value = "https://instagram.com/mikaeljordan";
        }

        updatePreview();
        saveDraft();
      });
    }

    if (copySummaryBtn) {
      copySummaryBtn.addEventListener("click", async () => {
        const socialLines = getSocialItems().map(
          (item) => `${item.label}: ${item.url}`
        );

        const text = [
          `Name: ${previewName.textContent}`,
          `Role: ${previewRole ? previewRole.textContent : ""}`,
          `Summary: ${previewBio ? previewBio.textContent : ""}`,
          `Featured Project: ${previewProject ? previewProject.textContent : ""}`,
          ...socialLines,
        ].join("\n");

        try {
          await navigator.clipboard.writeText(text);
          const originalText = copySummaryBtn.textContent;
          copySummaryBtn.textContent = "Copied!";
          setTimeout(() => {
            copySummaryBtn.textContent = originalText;
          }, 1500);
        } catch {
          alert("Gagal menyalin otomatis. Coba blok dan salin manual ya.");
        }
      });
    }

    if (clearDraftBtn) {
      clearDraftBtn.addEventListener("click", () => {
        inputName.value = "";
        if (inputRole) inputRole.value = "";
        if (inputBio) inputBio.value = "";
        if (inputProject) inputProject.value = "";
        if (inputGithub) inputGithub.value = "";
        if (inputLinkedin) inputLinkedin.value = "";
        if (inputInstagram) inputInstagram.value = "";

        checkboxes.forEach((cb) => (cb.checked = false));
        localStorage.removeItem(STORAGE_KEY);
        updatePreview();
        updateProgress();
      });
    }

    loadDraft();
    updatePreview();
    updateProgress();
  }

  // 3. Logika halaman publishing.html
  const downloadHtmlBtn = document.getElementById("downloadHtmlBtn");
  if (downloadHtmlBtn) {
    const pubName = document.getElementById("pubName");
    const pubRole = document.getElementById("pubRole");
    const pubBio = document.getElementById("pubBio");
    const pubProject = document.getElementById("pubProject");
    const pubSocials = document.getElementById("pubSocials");
    const copyHtmlBtn = document.getElementById("copyHtmlBtn");
    const publishFeedback = document.getElementById("publishFeedback");

    function buildPortfolioHtml(draft) {
      const name = escapeHtml(draft?.name?.trim() || "Your Name");
      const role = escapeHtml(draft?.role?.trim() || "Target Role");
      const bio = escapeHtml(
        draft?.bio?.trim() || "Short summary about your skills."
      );
      const project = escapeHtml(
        draft?.project?.trim() || "Featured project description."
      );

      const links = [
        { label: "GitHub", url: normalizeUrl(draft?.github) },
        { label: "LinkedIn", url: normalizeUrl(draft?.linkedin) },
        { label: "Instagram", url: normalizeUrl(draft?.instagram) },
      ]
        .filter((item) => item.url)
        .map(
          (item) =>
            `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.label)}</a>`
        )
        .join(" · ");

      return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${name} — Portfolio</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 720px; margin: 48px auto; padding: 0 20px; color: #0f172a; line-height: 1.6; }
    .role { color: #475569; font-weight: 600; margin-top: 0; }
    .card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px; margin: 20px 0; }
    .links { display: flex; gap: 12px; flex-wrap: wrap; }
  </style>
</head>
<body>
  <main>
    <h1>${name}</h1>
    <p class="role">${role}</p>
    <p>${bio}</p>
    <section class="card">
      <h2>Featured Project</h2>
      <p>${project}</p>
    </section>
    ${links ? `<div class="links">${links}</div>` : ""}
  </main>
</body>
</html>`;
    }

    const savedDraft = readSavedDraft();
    if (
      savedDraft &&
      (savedDraft.name || savedDraft.role || savedDraft.bio || savedDraft.project)
    ) {
      if (pubName) pubName.textContent = savedDraft.name?.trim() || "Your Name";
      if (pubRole) pubRole.textContent = savedDraft.role?.trim() || "Target Role";
      if (pubBio) pubBio.textContent = savedDraft.bio?.trim() || "";
      if (pubProject) {
        pubProject.textContent = savedDraft.project?.trim() || "-";
      }
      appendSocialIcons(pubSocials, savedDraft);
    }

    downloadHtmlBtn.addEventListener("click", () => {
      const htmlContent = buildPortfolioHtml(readSavedDraft());
      const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "portfolio.html";
      a.click();
      URL.revokeObjectURL(url);
      if (publishFeedback) {
        publishFeedback.textContent = "portfolio.html berhasil di-download!";
      }
    });

    if (copyHtmlBtn) {
      copyHtmlBtn.addEventListener("click", async () => {
        const htmlContent = buildPortfolioHtml(readSavedDraft());
        try {
          await navigator.clipboard.writeText(htmlContent);
          if (publishFeedback) {
            publishFeedback.textContent =
              "Kode HTML berhasil disalin ke clipboard.";
          }
        } catch {
          if (publishFeedback) {
            publishFeedback.textContent =
              "Gagal nyalin otomatis, coba klik Download portfolio.html.";
          }
        }
      });
    }
  }
});