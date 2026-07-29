const startingValue = document.getElementById("initial-value");
const positiveEl = document.getElementById("positive");
const resetButn = document.getElementById("reset");
const negitiveEl = document.getElementById("negative");
 
let count=0;

 function display() {
    startingValue.textContent=count;
 }

function positiveFunc(){
count++;
    display();
}

function negitiveFunc(){
        count--;
    display();
}

function resetFunc(){
    count=0;
    display();
}
positiveEl.addEventListener('click', positiveFunc);
negitiveEl.addEventListener('click', negitiveFunc);
resetButn.addEventListener('click', resetFunc);