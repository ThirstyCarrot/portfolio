const byId = (id) => document.getElementById(id);

const year = byId("currentYear");
if (year) year.textContent = new Date().getFullYear();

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
    window.location.href = contactForm.action + "?subject=" +
      encodeURIComponent(fields.get("subject")) + "&body=" + encodeURIComponent(body);
  });
}
