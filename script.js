// Songs Data
let songs = [
    {
        title: "Song One",
        artist: "Artist A",
        src: "song1.mp3",
        cover: "ranjha.jpg"
    },
    {
        title: "Song Two",
        artist: "Artist B",
        src: "song2.mp3",
        cover: "ranjha.jpg"
    },
    {
        title: "Song Three",
        artist: "Artist C",
        src: "song3.mp3",
        cover: "ranjha.jpg"
    }
];

let index = 0;

// Elements
const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("song-img");

const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");

const volume = document.getElementById("volume");

// Load Song
function loadSong(i) {
    title.innerText = songs[i].title;
    artist.innerText = songs[i].artist;
    cover.src = songs[i].cover;
    audio.src = songs[i].src;
}

loadSong(index);

// Play & Pause
playBtn.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
        playBtn.textContent = "⏸";
    } else {
        audio.pause();
        playBtn.textContent = "▶";
    }
});

// Next Song
nextBtn.addEventListener("click", () => {
    index = (index + 1) % songs.length;
    loadSong(index);
    audio.play();
    playBtn.textContent = "⏸";
});

// Previous Song
prevBtn.addEventListener("click", () => {
    index = (index - 1 + songs.length) % songs.length;
    loadSong(index);
    audio.play();
    playBtn.textContent = "⏸";
});

// Update Progress Bar
audio.addEventListener("timeupdate", () => {
    progress.value = (audio.currentTime / audio.duration) * 100;

    // current time
    let minutes = Math.floor(audio.currentTime / 60);
    let seconds = Math.floor(audio.currentTime % 60);
    currentTimeEl.textContent = `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;

    // duration
    if (audio.duration) {
        let dMin = Math.floor(audio.duration / 60);
        let dSec = Math.floor(audio.duration % 60);
        durationEl.textContent = `${dMin}:${dSec < 10 ? "0" + dSec : dSec}`;
    }
});

// Seek Music
progress.addEventListener("input", () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

// Volume Control
volume.addEventListener("input", () => {
    audio.volume = volume.value;
});

// Auto play next after finishing
audio.addEventListener("ended", () => {
    nextBtn.click();
});
