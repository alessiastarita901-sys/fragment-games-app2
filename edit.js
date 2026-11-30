const editButton = document.getElementById("edit-mode-btn");

if (editButton) {
  editButton.addEventListener("click", () => {
    const editing = document.body.contentEditable !== "true";

    document.body.contentEditable = editing ? "true" : "false";

    editButton.textContent = editing
      ? "💾 Finish Editing"
      : "✏️ Edit Website";
  });
}
