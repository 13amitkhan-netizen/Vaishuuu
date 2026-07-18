// ==============================
// Happy Birthday Vaishu 🤍
// script.js
// ==============================

const pages = {
  welcome: document.getElementById("welcome"),
  cake: document.getElementById("cakePage"),
  letter: document.getElementById("letterPage"),
  gift: document.getElementById("giftPage")
};

const startBtn = document.getElementById("startBtn");
const cakeBtn = document.getElementById("cakeBtn");
const giftBtn = document.getElementById("giftBtn");
const openGift = document.getElementById("openGift");

const typing = document.getElementById("typing");
const finalMessage = document.getElementById("finalMessage");

function show(page){
    Object.values(pages).forEach(p=>p.classList.remove("active"));
    page.classList.add("active");
}

// Welcome → Cake
startBtn.onclick = ()=>{
    show(pages.cake);
};

// Cake → Letter
cakeBtn.onclick = ()=>{
    show(pages.letter);
    typeLetter();
};

const message =
`Happy Birthday, Vaishu! 🤍

I hope this special day brings you happiness, peace, and countless beautiful memories.

May you always keep smiling, achieve every dream you chase, and always be surrounded by people who truly care about you.

Thank you for being someone special.

Have an amazing birthday and a wonderful year ahead. ✨`;

let i = 0;

function typeLetter(){

    typing.innerHTML = "";

    const timer = setInterval(()=>{

        typing.innerHTML += message.charAt(i);

        i++;

        if(i >= message.length){
            clearInterval(timer);
        }

    },35);

}

// Letter → Gift
giftBtn.onclick = ()=>{
    show(pages.gift);
};

// Gift Animation
openGift.onclick = ()=>{

    openGift.style.display = "none";

    finalMessage.style.display = "block";

    launchConfetti();

};

// ======================
// Simple Confetti
// ======================

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize",()=>{
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

let particles = [];

function launchConfetti(){

    particles = [];

    for(let i=0;i<220;i++){

        particles.push({

            x:Math.random()*canvas.width,
            y:-20,

            size:Math.random()*8+4,

            speed:Math.random()*4+2,

            color:[
                "#FFD700",
                "#F5DEB3",
                "#FFFFFF",
                "#E6BE8A"
            ][Math.floor(Math.random()*4)],

            angle:Math.random()*360

        });

    }

    animate();
}

function animate(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach(p=>{

        p.y += p.speed;
        p.x += Math.sin(p.angle)*1.5;

        ctx.fillStyle = p.color;

        ctx.fillRect(p.x,p.y,p.size,p.size);

        p.angle += 0.08;

    });

    particles = particles.filter(p=>p.y<canvas.height+20);

    if(particles.length>0){
        requestAnimationFrame(animate);
    }

}