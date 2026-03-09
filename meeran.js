let setTimer = new Date("March 31, 2026 00:00:00").getTime();

let setfunc = setInterval(()=>{

    let newTimer = new Date().getTime();
    let difference = setTimer-newTimer;

 

  let seconds = Math.floor((difference % (1000 * 60)) / 1000);
  document.getElementById("count").innerText=seconds;


    if(seconds===15){
    clearInterval(setfunc);
        document.getElementById("count").innerText=0;
    } 
},1000);
 

    const alert1= document.getElementById("alert1");
    alert1.addEventListener("click",()=>{
    setTimeout(()=>{
            alert("Three Seconds Over");
        },3000)
    }
    )
    
    