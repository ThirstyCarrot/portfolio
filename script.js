const byId = (id) => document.getElementById(id);

const year = byId("currentYear");
if (year) year.textContent = new Date().getFullYear();

const resumeDialog = byId("resumeModal");
if (resumeDialog && typeof resumeDialog.showModal === "function") {
  const resumeSection = byId("resume");
  byId("resumeModalBody").append(byId("resumeContent"));
  resumeSection.hidden = true;
  for (const id of ["btnOpenResumeNav", "btnOpenResumeHero"]) {
    byId(id).setAttribute("aria-haspopup", "dialog");
    byId(id).addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      resumeDialog.showModal();
    });
  }
  if (window.location.hash === "#resume") resumeDialog.showModal();
}

function connectDialog(dialog, closeIds) {
  if (!dialog) return;
  for (const id of closeIds) byId(id).addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}
connectDialog(resumeDialog, ["btnCloseResume", "btnCloseResumeFooter"]);

const projectDialog = byId("projectModal");
if (projectDialog && typeof projectDialog.showModal === "function") {
  const trigger = byId("eternalPlanNotes");
  trigger.hidden = false;
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.addEventListener("click", () => projectDialog.showModal());
  connectDialog(projectDialog, ["btnCloseProjectModal", "btnCloseProjectFooter"]);
}

const copyEmail = byId("copyEmailBtn");
const address = "business@jacob.irish";
if (copyEmail) {
  copyEmail.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(address);
      copyEmail.textContent = "Copied";
    } catch {
      copyEmail.textContent = "Copy unavailable";
    }
    window.setTimeout(() => { copyEmail.textContent = "Copy email"; }, 2000);
  });
}

const contactForm = byId("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = new FormData(contactForm);
    const body = [
      "Name: " + fields.get("name"),
      "Email: " + fields.get("email"),
      "",
      fields.get("message"),
    ].join("\r\n");
    const status = byId("formStatus");
    status.hidden = false;
    status.textContent = "Opening your email app with a draft.";
    window.location.href = "mailto:" + address + "?subject=" +
      encodeURIComponent(fields.get("subject")) + "&body=" + encodeURIComponent(body);
  });
}
