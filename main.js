var first = document.getElementById("box");
// take the input box

let num = Math.floor(Math.random() * 30 + 1);
console.log(num);
//random number generator

let but = document .getElementById("button") .addEventListener("click",function(){
    let box = Number(first.value);
    console.log(box);
    //box is input value
    let pa=document.getElementById("result");

    if(num===box)//to checkthe value is equal ornot equal
    {
          pa.textContent="you win🏆🥇";

    }
    else if(box>30)
    {
        pa.textContent="invalid input ❌ enter num below 30";
    }
     else if(box<0)
    {
        pa.textContent="invalid input❌";
    }
    else if(num>box)
    {
        pa.textContent="Too low📉";
    }
    else if(num<box)
        {
            pa.textContent="Too High📈";
    }
    else{
        pa.textContent="invalid input❌"
    }
});
