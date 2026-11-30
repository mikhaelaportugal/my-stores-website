const clickSound = new Audio("sounds/buttonclick.mp3");
const kitties = document.querySelectorAll(".store-image");

kitties.forEach(function (kitty) {
    kitty.addEventListener("click", function () {
        clickSound.currentTime = 0;
        clickSound.play();
    });
});
