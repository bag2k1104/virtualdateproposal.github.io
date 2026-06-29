/* =====================================================
   CONFETTI.JS
   Romantic Confetti Engine
===================================================== */

(function () {

    const container = document.getElementById("confetti-container");

    if (!container) return;

    const colors = [
        "#ff5ea2",
        "#ffb3d9",
        "#ffd6ec",
        "#cdb7ff",
        "#ffffff",
        "#ff77b7"
    ];

    /* ==========================================
       CREATE SINGLE CONFETTI PIECE
    ========================================== */

    function createConfettiPiece(x) {

        const piece = document.createElement("div");

        piece.classList.add("confetti");

        piece.style.left = (x || Math.random() * 100) + "vw";

        piece.style.background = colors[Math.floor(Math.random() * colors.length)];

        piece.style.width = (Math.random() * 8 + 6) + "px";

        piece.style.height = (Math.random() * 12 + 8) + "px";

        piece.style.opacity = Math.random() + 0.5;

        piece.style.animationDuration = (Math.random() * 3 + 2) + "s";

        piece.style.transform = `rotate(${Math.random() * 360}deg)`;

        container.appendChild(piece);

        setTimeout(() => {

            piece.remove();

        }, 5000);
    }

    /* ==========================================
       BURST CONFETTI (MAIN FUNCTION)
    ========================================== */

    function burstConfetti(amount = 120) {

        for (let i = 0; i < amount; i++) {

            setTimeout(() => {

                createConfettiPiece();

            }, i * 5);
        }
    }

    /* ==========================================
       CONTINUOUS CONFETTI (OPTIONAL MODE)
    ========================================== */

    let interval = null;

    function startContinuousConfetti() {

        if (interval) return;

        interval = setInterval(() => {

            createConfettiPiece();

        }, 150);
    }

    function stopContinuousConfetti() {

        clearInterval(interval);

        interval = null;
    }

    /* ==========================================
       CLICK CONFETTI (EASTER EGG)
    ========================================== */

    document.addEventListener("click", (e) => {

        if (Math.random() > 0.85) {

            createConfettiPiece(e.clientX / window.innerWidth * 100);
        }
    });

    /* ==========================================
       GLOBAL EXPORTS
    ========================================== */

    window.startConfetti = function () {

        burstConfetti(150);

    };

    window.startSoftConfetti = function () {

        burstConfetti(60);

    };

    window.startContinuousConfetti = startContinuousConfetti;

    window.stopContinuousConfetti = stopContinuousConfetti;

})();
