const textareaEl = document.getElementById("textarea");
const textcountEl = document.getElementById("textcount");
  function inputfield(){
    const charLength = textareaEl.value.length;
    textcountEl.textContent = charLength;
}

textareaEl.addEventListener("input", inputfield);  
