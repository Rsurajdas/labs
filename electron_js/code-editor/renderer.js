let newBtn, openBtn, saveBtn, editor;

function updateInfo(path) {
  let typeDisplay = "No such document";
  let type = "";
  if (path) {
    const filename = path.match(/[^/]+$/)[0];
    document.getElementById("filename-span").innerText = filename;
    document.title = filename;

    if (path.match(/.html$/)) {
      type = "html";
      typeDisplay = "HTML";
    } else if (path.match(/.css$/)) {
      type = "css";
      typeDisplay = "CSS";
    } else if (path.match(/.js$/)) {
      type = "javascript";
      typeDisplay = "Javascript";
    }
    editor.setOption("mode", type);
    document.getElementById("type-span").innerText = type;
  }
}

function handlePathReceived(fileEntry) {
  updateInfo(fileEntry.filePath);
  if (fileEntry.content) {
    editor.setValue(fileEntry.content);
  }
}

const handleNewBtn = () => {
  editor.setValue("");
  document.getElementById("filename-span").innerText = null;
  document.getElementById("type-span").innerText = null;
};

const handleOpenBtn = () => {
  window.api.sendMessage("file-open");
};

const handleSaveBtn = () => {
  const editorContent = editor.getValue();
  window.api.sendMessage("file-save", editorContent);
};

window.api.receiveMessage("path-selected", (fileEntry) => {
  if (fileEntry) {
    handlePathReceived(fileEntry);
  } else {
    alert("Error saving the file");
  }
});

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
