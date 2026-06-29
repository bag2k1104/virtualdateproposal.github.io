/* =====================================================
   HEARTS.JS
   Floating Hearts Engine
===================================================== */

(function () {

    const container = document.getElementById("floating-hearts");

    if (!container) return;

    const hearts = ["❤️", "💖", "💗", "💘", "💝"];

    /* ==========================================
       CREATE SINGLE HEART
    ========================================== */

    function createHeart(x, y, size, speed) {

        const heart = document.createElement("div");

        heart.classList.add("heart-float");

        heart.innerText = hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.left = (x || Math.random() * window.innerWidth) + "px";

        heart.style.top = (y || window.innerHeight) + "px";

        heart.style.fontSize = (size || Math.random() * 20 + 10) + "px";

        heart.style.animationDuration = (speed || Math.random() * 3 + 3) + "s";

        heart.style.position = "absolute";

        container.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 6000);
    }

    /* ==========================================
       AUTO SPAWN HEARTS
    ========================================== */

    function autoHeartRain() {

        setInterval(() => {

            createHeart();

        }, 700);

    }

    /* ==========================================
       MOUSE MOVE HEARTS
    ========================================== */

    let lastSpawn = 0;

    document.addEventListener("mousemove", (e) => {

        const now = Date.now();

        if (now - lastSpawn < 120) return;

        lastSpawn = now;

        createHeart(
            e.clientX,
            e.clientY,
            Math.random() * 18 + 8,
            Math.random() * 2 + 2
        );

    });

    /* ==========================================
       CLICK HEART BURST
    ========================================== */

    document.addEventListener("click", (e) => {

        for (let i = 0; i < 8; i++) {

            setTimeout(() => {

                createHeart(
                    e.clientX,
                    e.clientY,
                    Math.random() * 22 + 10,
                    Math.random() * 2 + 2
                );

            }, i * 50);

        }

    });

    /* ==========================================
       TOUCH SUPPORT (MOBILE)
    ========================================== */

    document.addEventListener("touchstart", (e) => {

        const touch = e.touches[0];

        if (!touch) return;

        for (let i = 0; i < 5; i++) {

            createHeart(
                touch.clientX,
                touch.clientY,
                Math.random() * 18 + 10,
                Math.random() * 2 + 2
            );

        }

    });

    /* ==========================================
       START LOOP
    ========================================== */

    autoHeartRain();

    /* ==========================================
       OPTIONAL GLOBAL CONTROL
    ========================================== */

    window.spawnHeartBurst = function (x, y) {

        for (let i = 0; i < 10; i++) {

            setTimeout(() => {

                createHeart(
                    x,
                    y,
                    Math.random() * 22 + 10,
                    Math.random() * 2 + 2
                );

            }, i * 60);

        }

    };

})();