const targetDate = new Date("June 13, 2026 00:00:00").getTime();

const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

setInterval(() => {

const now = new Date().getTime();

const distance = targetDate - now;

days.innerHTML = Math.floor(distance/(1000*60*60*24));

hours.innerHTML = Math.floor((distance%(1000*60*60*24))/(1000*60*60));

minutes.innerHTML = Math.floor((distance%(1000*60*60))/(1000*60));

seconds.innerHTML = Math.floor((distance%(1000*60))/1000);

},1000);


const music=document.getElementById("music");

const btn=document.getElementById("playMusic");

btn.onclick=()=>{

if(music.paused){

music.play();

btn.innerHTML="⏸️ إيقاف الموسيقى";

}else{

music.pause();

btn.innerHTML="🎵 تشغيل الموسيقى";

}

};


const hearts=document.getElementById("hearts");

setInterval(()=>{

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";
heart.style.left=Math.random()*100+"vw";
heart.style.top="100vh";
heart.style.fontSize=(20+Math.random()*30)+"px";
heart.style.animation="float 6s linear forwards";

hearts.appendChild(heart);

setTimeout(()=>heart.remove(),6000);

},300);


const style=document.createElement("style");

style.innerHTML=`

@keyframes float{

0%{

transform:translateY(0) scale(1);

opacity:1;

}

100%{

transform:translateY(-120vh) scale(2);

opacity:0;

}

}

`;

document.head.appendChild(style);