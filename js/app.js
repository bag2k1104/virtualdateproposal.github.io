/* =====================================================
   OUR VIRTUAL DATE
   app.js
   Part 3A
===================================================== */

"use strict";

/* =====================================================
   ELEMENTS
===================================================== */

const pages = document.querySelectorAll(".page");
const nextButtons = document.querySelectorAll(".next");
const dateProceed = document.getElementById("dateProceed");

const musicButton = document.getElementById("musicToggle");
const bgMusic = document.getElementById("bgMusic");

/* =====================================================
   CURRENT PAGE
===================================================== */

let currentPage = "page1";
let isSending = false;

/* =====================================================
   SHOW PAGE
===================================================== */

function showPage(pageId) {

    // Hide every page
    pages.forEach(page => {
        page.classList.remove("active");
    });

    // Show requested page
    const page = document.getElementById(pageId);

    if (!page) return;

    page.classList.add("active");

    currentPage = pageId;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    /* -----------------------------
       PAGE RESETS
    ----------------------------- */

    // Reset the "No" button whenever Page 3 opens
    if (pageId === "page3") {

        if (typeof resetNoButton === "function") {

            resetNoButton();

        }

        escapeCount = 0;
        canClickNo = false;

    }

    /* -----------------------------
       PAGE EVENTS
    ----------------------------- */

    // Celebration 🎉
    if (pageId === "page4") {

        if (typeof startConfetti === "function") {

            startConfetti();

        }

    }

    // Romantic ending ❤️
    if (pageId === "page6") {

        if (typeof heartExplosion === "function") {

            heartExplosion();

        }

    }

    // Sad page 😢
    // if (pageId === "page7") {

    //     showToast("Please don't leave me... 🥺");

    // }

    // Funny page 😂
    // if (pageId === "page10") {

    //     showToast("Mission failed... for now 😂");

    // }

}

/* =====================================================
   NORMAL BUTTON NAVIGATION
===================================================== */

nextButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        const next = button.dataset.next;

        if(next){

            showPage(next);

        }

    });

});

/* =====================================================
   DATE VALIDATION
===================================================== */

/* =====================================================
   POLISHED EMAIL TRACKING SYSTEM (PAGE 2)
===================================================== */

async function sendDateEmail(selectedValue) {

    if (!window.emailjs) {
        console.error("EmailJS not loaded");
        return { success: false };
    }

    try {

        const payload = {
            from_name: "Virtual Date Website 💌",
            selected_date: selectedValue,
            submitted_at: new Date().toLocaleString(),
            message: "He Confirms the date! 💖"
        };

        await emailjs.send(
            "service_d2wqwks",
            "template_isb1iw5",
            payload
        );

        return { success: true };

    } catch (error) {

        console.error("EmailJS error:", error);

        return { success: false };

    }
}

/* =====================================================
   MUSIC
===================================================== */

let musicPlaying = false;

if(musicButton){

    musicButton.addEventListener("click",()=>{

        if(!bgMusic) return;

        if(!musicPlaying){

            bgMusic.play();

            musicPlaying = true;

            musicButton.textContent = "🔊";

        }

        else{

            bgMusic.pause();

            musicPlaying = false;

            musicButton.textContent = "🎵";

        }

    });

}

/* =====================================================
   TOAST
===================================================== */

function showToast(message){

    let toast = document.getElementById("toast");

    if(!toast){

        toast = document.createElement("div");

        toast.id = "toast";

        document.body.appendChild(toast);

    }

    toast.innerText = message;

    toast.classList.add("show");

    clearTimeout(toast.timeout);

    toast.timeout = setTimeout(()=>{

        toast.classList.remove("show");

    },2500);

}

/* =====================================================
   PAGE POP EFFECT
===================================================== */

pages.forEach(page=>{

    page.addEventListener("animationend",()=>{

        page.classList.remove("pop");

    });

});

/* =====================================================
   SHOW SELECTED DATE
===================================================== */

const radios = document.querySelectorAll(

    "input[name='date']"

);

radios.forEach(radio=>{

    radio.addEventListener("change",()=>{

        // showToast(

        //     "Date selected! ❤️"

        // );

    });

});

/* =====================================================
   KEYBOARD SUPPORT
===================================================== */

document.addEventListener("keydown",(e)=>{

    if(e.key === "Enter"){

        const active = document.querySelector(

            ".page.active"

        );

        if(!active) return;

        const button = active.querySelector(

            ".primary"

        );

        if(button){

            button.click();

        }

    }

});

/* =====================================================
   RESTORE DATE
===================================================== */

window.addEventListener("load",()=>{

    const saved = localStorage.getItem(

        "virtualDate"

    );

    if(saved){

        const radio = document.querySelector(

            `input[value="${saved}"]`

        );

        if(radio){

            radio.checked = true;

        }

    }

});

/* =====================================================
   PRELOAD IMAGES
===================================================== */

const images = [

    "assets/games.svg",

    "assets/quiz.svg",

    "assets/snacks.svg"

];

images.forEach(src=>{

    const img = new Image();

    img.src = src;

});

/* =====================================================
   DISABLE RIGHT CLICK
   (Optional cute protection)
===================================================== */

document.addEventListener(

    "contextmenu",

    e=>{

        e.preventDefault();

        // showToast(

        //     "Hehe... no peeking! ❤️"

        // );

    }

);

/* =====================================================
   DOUBLE CLICK HEART
===================================================== */

document.addEventListener(

    "dblclick",

    ()=>{

        if(typeof spawnHeart === "function"){

            spawnHeart();

        }

    }

);

/* =====================================================
   INITIALIZE
===================================================== */

showPage(currentPage);

console.log(

    "❤️ Our Virtual Date initialized."

);
/* =====================================================
   PART 3B-1
   ESCAPING "NO" BUTTON
===================================================== */

const noButton = document.getElementById("noButton");

// const funnyMessages = [

//     "Nope 😜",
//     "Try again! ❤️",
//     "You almost got me! 😂",
//     "Please forgive me 🥺",
//     "I'm too fast! 💨",
//     "Don't press me 😭",
//     "Pretty please? ❤️",
//     "Hehe 😆",
//     "Catch me first! 🏃",
//     "Love wins! ❤️"
// ];

let escapeCount = 0;

let canClickNo = false;


/* =====================================================
   MOVE BUTTON
===================================================== */

function moveNoButton(){
    if(!noButton) return;
    if(canClickNo) return;
    const container = document.querySelector(".container");
    const rect = container.getBoundingClientRect();
    const buttonWidth = noButton.offsetWidth;
    const buttonHeight = noButton.offsetHeight;
    const maxX = rect.width - buttonWidth - 40;
    const maxY = rect.height - buttonHeight - 40;
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    noButton.style.position = "absolute";
    noButton.style.left = randomX + "px";
    noButton.style.top = randomY + "px";
    escapeCount++;
    // showToast(

    //     funnyMessages[
    //         Math.floor(
    //             Math.random() * funnyMessages.length
    //         )
    //     ]

    // );
    noButton.classList.add("shake");

    setTimeout(()=>{

        noButton.classList.remove("shake");

    },500);
    /* After several attempts,
       allow user to click */

    if(escapeCount >= 8){
        canClickNo = true;
        // showToast(
        //     "Okay okay... you caught me 😭"
        // );

    }

}


/* =====================================================
   DESKTOP
===================================================== */

if(noButton){

    noButton.addEventListener(

        "mouseenter",

        ()=>{

            moveNoButton();

        }

    );

}


/* =====================================================
   MOBILE
===================================================== */

if(noButton){

    noButton.addEventListener(

        "touchstart",

        (e)=>{

            if(canClickNo) return;

            e.preventDefault();

            moveNoButton();

        },
        {
            passive:false

        }

    );

}


/* =====================================================
   CLICK
===================================================== */

if(noButton){

    noButton.addEventListener(

        "click",

        (e)=>{

            if(!canClickNo){

                e.preventDefault();

                moveNoButton();

                return;

            }

            showPage("page7");

        }

    );

}


/* =====================================================
   RESET
===================================================== */

function resetNoButton() {

    if (!noButton) return;

    noButton.style.position = "";
    noButton.style.left = "";
    noButton.style.top = "";
    noButton.style.right = "";
    noButton.style.bottom = "";
    noButton.style.transform = "";
}

/* =====================================================
   EASTER EGG
===================================================== */

if(noButton){

    noButton.addEventListener(

        "dblclick",

        ()=>{

            // showToast(

            //     "Wow... you're persistent 😂❤️"

            // );

        }

    );

}
// part 5
/* =====================================================
   FLOATING HEARTS ENGINE
===================================================== */

// function spawnHeart(){

//     const heartsContainer = document.getElementById("floating-hearts");

//     if(!heartsContainer) return;

//     const heart = document.createElement("div");

//     heart.classList.add("heart-float");

//     heart.innerText = "❤️";

//     const size = Math.random() * 20 + 10;

//     heart.style.fontSize = size + "px";

//     heart.style.left = Math.random() * 100 + "vw";

//     heart.style.animationDuration = (Math.random() * 3 + 3) + "s";

//     heartsContainer.appendChild(heart);

//     setTimeout(()=>{

//         heart.remove();

//     },6000);
// }
// // heart loop
// setInterval(()=>{

//     spawnHeart();

// }, 800);
// confetti
/* =====================================================
   CONFETTI ENGINE
===================================================== */

function startConfetti(){

    const container = document.getElementById("confetti-container");

    if(!container) return;

    const colors = ["#ff5ea2","#ffb3d9","#ffd6ec","#cdb7ff","#ffffff"];

    for(let i=0;i<120;i++){

        const confetti = document.createElement("div");

        confetti.classList.add("confetti");

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.background = colors[Math.floor(Math.random()*colors.length)];

        confetti.style.animationDuration = (Math.random() * 3 + 2) + "s";

        container.appendChild(confetti);

        setTimeout(()=>{

            confetti.remove();

        },5000);
    }
}
/* =====================================================
   HEART BURST ON CLICK
===================================================== */

function heartExplosion(){

    const container = document.getElementById("floating-hearts");

    if(!container) return;

    for(let i=0;i<20;i++){

        const heart = document.createElement("div");

        heart.innerText = "💖";

        heart.style.position = "absolute";

        heart.style.left = "50%";

        heart.style.top = "50%";

        heart.style.fontSize = (Math.random()*20 + 10) + "px";

        heart.style.transform = "translate(-50%, -50%)";

        heart.style.animation = "floatUp 2s ease-out forwards";

        heart.style.opacity = "1";

        container.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },2000);
    }
}
/* =====================================================
   SPARKLE EFFECT ON CLICK
===================================================== */

document.addEventListener("click",(e)=>{

    for(let i=0;i<3;i++){

        const sparkle = document.createElement("div");

        sparkle.classList.add("sparkle");

        sparkle.style.left = e.clientX + "px";

        sparkle.style.top = e.clientY + "px";

        sparkle.style.position = "fixed";

        sparkle.style.background = "#fff";

        sparkle.style.borderRadius = "50%";

        document.body.appendChild(sparkle);

        setTimeout(()=>{

            sparkle.remove();

        },1500);
    }
});
/* =====================================================
   CARD CLICK POP EFFECT
===================================================== */

const cards = document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("click",()=>{

        card.classList.add("pop");

        setTimeout(()=>{

            card.classList.remove("pop");

        },400);

    });

});
/* =====================================================
   FINAL INIT CHECK
===================================================== */

dateProceed?.addEventListener("click", async () => {

    if (isSending) return;

    const selected = document.querySelector("input[name='date']:checked");

    if (!selected) {
        // showToast("Please pick a date first 🥺");
        return;
    }

    isSending = true;

    // showToast("Sending your answer... 💌");

    localStorage.setItem("virtualDate", selected.value);

    const result = await sendDateEmail(selected.value);

    isSending = false;

    // if (result?.success) {
    //     showToast("I got your answer ❤️");
    // } else {
    //     showToast("Sent locally (email failed) 💔");
    // }

    setTimeout(() => {
        showPage("page3");
    }, 800);

});