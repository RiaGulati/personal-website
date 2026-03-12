const hobbyImages = [
    "images/pyramid.jpeg",
    "images/running.jpeg",
    "images/stick.jpeg",
    "images/valentines.jpeg",
    "images/eating.jpeg",
    "images/hiking.jpeg",
    "images/puzzle.jpeg",
    "images/sunset.jpeg",
    "images/washington.jpeg"
];

function showRandomHobby() {

    const randomIndex = Math.floor(Math.random() * hobbyImages.length);

    document.getElementById("hobbyImage").src = hobbyImages[randomIndex];

}