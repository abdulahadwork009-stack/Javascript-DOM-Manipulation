const checkboxEl = document.getElementById("checkbox");
const passwordEl = document.getElementById("passfield");

function showPassword(){
    if (checkboxEl.checked) {
        passwordEl.type = "text";
    } else {
        passwordEl.type = "password";
    }
}

checkboxEl.addEventListener('change', showPassword);