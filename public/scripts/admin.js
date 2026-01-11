document.addEventListener("click", (e) => {
    const isEditBtn = e.target.classList.contains("edit-btn");
    const isSaveBtn = e.target.classList.contains("save-btn");
    const isDeleteBtn = e.target.classList.contains("delete-btn");

    if (!isEditBtn && !isSaveBtn && !isDeleteBtn) return;

    e.preventDefault();

    const row = e.target.closest("tr");
    const email = row.querySelector(".email");
    const edit = row.querySelector(".edit-btn");
    const save = row.querySelector(".save-btn");
    const deleteBtn = row.querySelector(".delete-btn");
    const blocked = row.querySelector(".blocked");

    if (isEditBtn) {
        email.contentEditable = true;
        blocked.contentEditable = true;
        email.focus();
        edit.style.display = "none";
        save.style.display = "inline-block";
        return;
    }

    if (isSaveBtn) {
        const newEmail = email.textContent.trim();
        const newBlocked = blocked.textContent.trim();

        try {
            const response = async () => {
                const result = await fetch(`/app/admin/users/${save.dataset.id}`, {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ email: newEmail, isBlocked: newBlocked }),
                });
                return result;
            };
            response();
            console.log("Fetch response received, status:", response);
            email.contentEditable = false;
            blocked.contentEditable = false;
            edit.style.display = "inline-block";
            save.style.display = "none";
        } catch (err) {
            console.error("Fetch error:", err);
            alert("Error saving changes: " + err.message);
        }
    }

    if (isDeleteBtn) {
        const userId = deleteBtn.dataset.id;
        if (!confirm("Are you sure you want to delete this user? ")) return;
        try {
            const response = async () => {
                const result = await fetch(`/app/admin/users/${userId}`, {
                    method: "DELETE",
                });
                return result;
            };
            response();
            row.remove();
        } catch (err) {
            console.error(err);
            alert("Could not delete user");
        }
    }
});
