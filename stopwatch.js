let msec=0;
let sec=0;
let min=0;
let hr=0;

let displayTime = document.getElementById("displayTime")

let timer = null;

function start(){
       if(timer !== null)
        {
        clearInterval(timer);
       }

       timer = setInterval(stopwatch,100);
}

function stop(){
    clearInterval(timer);
}

function reset(){
    clearInterval(timer);
    sec = min = hr = 0;
    displayTime.innerHTML="00:00:00:00";
}

function stopwatch(){
    msec++;
    if(msec == 100){
        msec = 0;
        sec++;
        if(sec == 60){
            sec = 0;
            min++;
            if(min == 0){
                min = 0;
                hr++;
            }
        }
    }

let h = hr;
let m = min;
let s = sec;


if(hr<10){
    h = "0" + hr;
}
if(min<10){
    m = "0" + min;
}
if(sec<10){
    s = "0" + sec;
}

displayTime.innerHTML = hr+":"+ m + ":"+ s + ":"+msec;

}

