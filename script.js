let sec=0,min=0,hr=0,timer=null;

function update(){
    document.getElementById("display").innerText =
    String(hr).padStart(2,'0')+":"+
    String(min).padStart(2,'0')+":"+
    String(sec).padStart(2,'0');
}

function run(){
    sec++;
    if(sec==60){sec=0;min++;}
    if(min==60){min=0;hr++;}
    update();
}

function start(){
    if(timer!=null) return;
    timer=setInterval(run,1000);
}

function pause(){
    clearInterval(timer);
    timer=null;
}

function reset(){
    clearInterval(timer);
    timer=null;
    sec=min=hr=0;
    update();
    document.getElementById("laps").innerHTML="";
}

function lap(){
    let li=document.createElement("li");
    li.innerText=document.getElementById("display").innerText;
    document.getElementById("laps").appendChild(li);
}