let time = document.getElementById("time");
let history = document.getElementById("history");

let m=0,s=0,ms=0, timer=null;

document.getElementById("start").onclick = () =>{
  if(timer) return;
  timer = setInterval(()=>{
    ms++;
    if(ms==100){ms=0; s++}
    if(s==60){s=0; m++}
    show();
  },10);
}

document.getElementById("stop").onclick = () =>{
  clearInterval(timer);
  timer=null;
  if(m||s||ms) history.innerHTML = `<li>${time.innerText}</li>` + history.innerHTML;
}

document.getElementById("reset").onclick = () =>{
  clearInterval(timer);
  timer=null;
  m=s=ms=0;
  show();
  history.innerHTML="";
}

function show(){
  time.innerText = `${pad(m)} : ${pad(s)} : ${pad(ms)}`;
}

function pad(n){
  return n<10 ? "0"+n : n;
}
