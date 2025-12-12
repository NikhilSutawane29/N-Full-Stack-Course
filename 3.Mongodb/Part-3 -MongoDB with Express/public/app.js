
// For Delete Route:

// We want to show Pop-up to confirm the delete operation. 

function confirmDelete(chatId) {
    let confirmation = confirm("Are you sure you want to delete this chat?");

    if(confirmation) {
        document.getElementById("deleteForm-" + chatId).submit();
    }
}