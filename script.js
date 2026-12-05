const byId = (id) => document.getElementById(id);

const year = byId("currentYear");
if (year) year.textContent = new Date().getFullYear();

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
