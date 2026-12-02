const welcomeDialog = document.getElementById("welcome-dialog");

if (sessionStorage.getItem("welcomeSeen") === null) {
    welcomeDialog.showModal();
}

welcomeDialog.addEventListener("close", () => {
    sessionStorage.setItem("welcomeSeen", "true");
});