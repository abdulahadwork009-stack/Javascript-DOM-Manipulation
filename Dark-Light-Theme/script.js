const themeButtonEl = document.getElementById("themebutton");

function changetheme() {
    document.body.classList.toggle("change-mode");
}

themeButtonEl.addEventListener("click", changetheme);