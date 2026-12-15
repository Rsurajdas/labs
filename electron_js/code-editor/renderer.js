let newBtn, openBtn, saveBtn, editor;

const handleNewBtn = () => {};
const handleOpenBtn = () => {};
const handleSaveBtn = () => {};

onload = function () {
  newBtn = document.getElementById("btn-new");
  openBtn = document.getElementById("btn-open");
  saveBtn = document.getElementById("btn-save");

  newBtn.addEventListener("click", handleNewBtn);
  openBtn.addEventListener("click", handleOpenBtn);
  saveBtn.addEventListener("click", handleSaveBtn);

  editor = CodeMirror(document.getElementById("editor"), {
    mode: { name: "javascript", json: true },
    lineNumber: true,
    theme: "lesser-dark",
  });
};
