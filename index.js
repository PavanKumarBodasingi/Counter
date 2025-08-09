let counterValue=document.getElementById("counter-value")
let incBtn=document.getElementById("inc-btn")
let resetBtn=document.getElementById("reset-btn")
let decBtn=document.getElementById("dec-btn")

let counter=0
incBtn.onclick=()=>{
    ++counter
    counterValue.textContent=counter
    if(counter>0){
        counterValue.style.color='green'
    }
    else if(counter===0){
        counterValue.style.color='black'
    }
}
decBtn.onclick=()=>{
    --counter
    counterValue.textContent=counter
    if(counter<0){
        counterValue.style.color='red'
    }
    else if(counter===0){
        counterValue.style.color='black'
    }
}
resetBtn.onclick=()=>{
    counter=0
    counterValue.textContent=counter
    if(counter===0){
        counterValue.style.color='black'
    }
}
