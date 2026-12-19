document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.geyElementById('name').value;
            localStorage.setItem('studentName', name);
            window.location.href = "home.html";
        });
    }
});