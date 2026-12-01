
document.getElementById("form").addEventListener("submit", function (e) {
  e.preventDefault();
  this.hidden = true;
  document.getElementById("obrigado").hidden = false;
});
