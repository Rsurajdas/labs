const crypto = require("crypto");

const inputElement = document.getElementById("text-input");

inputElement.addEventListener("input", function () {
  const inputText = this.value;

  const md5Hash = crypto
    .createHash("md5")
    .update(inputText, "utf8")
    .digest("hex");
  const sha1Hash = crypto
    .createHash("sha1")
    .update(inputText, "utf8")
    .digest("hex");
  const sha256Hash = crypto
    .createHash("sha256")
    .update(inputText, "utf8")
    .digest("hex");
  const sha512Hash = crypto
    .createHash("sha512")
    .update(inputText, "utf8")
    .digest("hex");

  document.getElementById("md5-output").textContent = md5Hash;
  document.getElementById("sha1-output").textContent = sha1Hash;
  document.getElementById("sha256-output").textContent = sha256Hash;
  document.getElementById("sha512-output").textContent = sha512Hash;
});
