const printButton = document.getElementById("printResume");
printButton.hidden = false;
printButton.addEventListener("click", () => window.print());
