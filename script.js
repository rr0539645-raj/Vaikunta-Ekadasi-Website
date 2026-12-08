
/* =====================================
   SELECT HTML ELEMENTS
===================================== */

const openButton = document.getElementById("openButton");

const doorScreen = document.getElementById("doorScreen");

const invitation = document.getElementById("invitation");

const shareButton = document.getElementById("shareButton");


/* =====================================
   TEMPLE DOOR OPENING
===================================== */

openButton.addEventListener("click", function () {

    // Door opening animation

    doorScreen.classList.add("open");

    openButton.disabled = true;

    openButton.textContent = "✨ வாசல் திறக்கப்படுகிறது ✨";


    // Show invitation after animation

    setTimeout(function () {

        doorScreen.style.display = "none";

        invitation.classList.add("show");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 2100);

});


/* =====================================
   SHARE INVITATION
===================================== */

shareButton.addEventListener("click", async function () {

    const shareData = {

        title: "வைகுண்ட ஏகாதசி விழா 2026",

        text:
        "ஸ்ரீ வேணுகோபாலகிருஷ்ணர் ஆலய வைகுண்ட ஏகாதசி விழா அழைப்பிதழ். அனைவரும் வருக!",

        url: window.location.href

    };


    // Mobile sharing option

    if (navigator.share) {

        try {

            await navigator.share(shareData);

        }

        catch (error) {

            if (error.name !== "AbortError") {
                console.log("Sharing failed:", error);
            }

        }

    }

    // Copy link option

    else {

        try {

            await navigator.clipboard.writeText(
                window.location.href
            );

            alert("Website Link Copy செய்யப்பட்டது!");

        }

        catch (error) {

            alert(
                "இந்த Website Link-ஐ Browser-ல் இருந்து Copy செய்யவும்."
            );

        }

    }

});


/* =====================================
   VAIGUNTA EKADASI COUNTDOWN
===================================== */

// Event date: 20 December 2026
// Temple opening time: 4:45 AM IST

const eventDate = new Date(
    "2026-12-20T04:45:00+05:30"
).getTime();


let countdownInterval;


function updateCountdown() {

    const now = Date.now();

    const difference = eventDate - now;


    // Event completed

    if (difference <= 0) {

        document.querySelector(
            ".countdown-section"
        ).innerHTML = `

            <h2>
                🙏 வைகுண்ட ஏகாதசி விழாவிற்கு
                அன்புடன் வரவேற்கிறோம்!
            </h2>

            <p>
                ஸ்ரீ வேணுகோபாலகிருஷ்ணர்
                அருள் பெறுக!
            </p>

        `;

        clearInterval(countdownInterval);

        return false;

    }


    // Calculate time

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );


    // Display countdown

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

    return true;

}


/* =====================================
   START COUNTDOWN
===================================== */

if (updateCountdown()) {

    countdownInterval = setInterval(
        updateCountdown,
        1000
    );

}


/* =====================================
   IMAGE ERROR CHECK
===================================== */

document.querySelectorAll("img").forEach(function (image) {

    image.addEventListener("error", function () {

        console.error(
            "Image not found:",
            image.getAttribute("src")
        );

    });

});
