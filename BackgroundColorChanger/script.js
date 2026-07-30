const BackColor = document.getElementById("ChangeColor");


function RandomColor(){
    let a = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);
    let c = Math.floor(Math.random()*256);

 document.body.style.backgroundColor=`rgb(${a},${b},${c})`;

     if(a < 100 && b < 100 && c < 100){
        BackColor.style.backgroundColor="white";
        BackColor.style.color="black";
     }
     else{
        BackColor.style.backgroundColor=" rgb(194, 194, 199)";
        BackColor.style.color="black";
     }
}
BackColor.addEventListener('click',RandomColor);