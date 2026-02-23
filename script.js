// Music
const playBtn = document.getElementById('playBtn');
const song = document.getElementById('song');

playBtn.addEventListener('click', () => {
    if(song.paused){
        song.play();
        playBtn.textContent = "Pause";
    } else {
        song.pause();
        playBtn.textContent = "Play";
    }
});

// Background Color
const colorBtn = document.getElementById('colorBtn');
const colors = ["#ECD1FF","#C4F0FF","#fE2C4FF","#FFC4C4"];
colorBtn.addEventListener('click', () => {
    document.body.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
});

// Random Member Photo
const randomPhotoBtn = document.getElementById('randomPhotoBtn');
const mainPhoto = document.getElementById('mainPhoto');
const images = [
    "jungwon.jpg",
    "heeseung.jpg",
    "jay.jpg",
    "jake.jpg",
    "sunghoon.jpg",
    "sunoo.jpg",
    "niki.jpg"
];

randomPhotoBtn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * images.length);
    mainPhoto.src = images[randomIndex];
});