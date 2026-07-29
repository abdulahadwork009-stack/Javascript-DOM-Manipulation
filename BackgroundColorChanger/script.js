const BackColor = document.getElementById("ChangeColor");
function RandomColor(){
    let a = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);
    let c = Math.floor(Math.random()*256);

 document.body.style.backgroundColor=`rgb(${a},${b},${c})`;
}
BackColor.addEventListener('click',RandomColor);