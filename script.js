
function nextScreen(number) {

    // Hide all screens
    const screens = document.querySelectorAll(".screen");

    screens.forEach(function(screen) {
        screen.classList.remove("active");
    });

    // Show selected screen
    document.getElementById("screen" + number)
        .classList.add("active");
}


function showMessage() {

    document.getElementById("finalMessage").innerHTML =
        "Thank you for being a part of my life, Sullu! 💗🥺";

    createHearts();
}


function createHearts() {

    const heartBox = document.getElementById("hearts");

    for (let i = 0; i < 20; i++) {

        const heart = document.createElement("span");

        heart.innerHTML = "💗";

        heart.style.position = "absolute";
        heart.style.left = Math.random() * 100 + "%";
        heart.style.bottom = "-30px";
        heart.style.fontSize = "25px";
        heart.style.animation = "rise 4s linear forwards";

        heartBox.appendChild(heart);

        setTimeout(function() {
            heart.remove();
        }, 4000);
    }
}
