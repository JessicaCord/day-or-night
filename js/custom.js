const body = document.querySelector("body");

function toggleDarkMode() {
    body.classList.toggle("dark-mode");
}

const button = document.querySelector("button");
button.addEventListener("click", toggleDarkMode);
