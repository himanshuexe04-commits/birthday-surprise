// Gift box click event
document.getElementById("giftBox").onclick = function() {
    document.getElementById("giftBox").style.display = "none";
    document.getElementById("surprise").classList.remove("hidden");
};

// Songs list
const songs = [
    "song1.mp3.mp3",
    "song2.mp3.mp3",
    "song3.mp3.mp3"
];

let player = document.getElementById("audioPlayer");

function playSong(i) {
    player.src = songs[i];
    player.play();
}
