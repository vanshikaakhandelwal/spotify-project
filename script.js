console.log("Lets write JavaScript");

let currentSong = new Audio();
let songs;
let currFolder;


function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) return "00:00";

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
}


async function getSongs(folder) {
    currFolder = folder;

    songs = [
        "song1.mp3","song2.mp3","song3.mp3","song4.mp3","song5.mp3",
        "song6.mp3","song7.mp3","song8.mp3","song9.mp3","song10.mp3"
    ];

    let songUL = document.querySelector(".songList ul");
    songUL.innerHTML = "";

    for (const song of songs) {
        songUL.innerHTML += `
        <li>
            <div class="info">
                <div>${song}</div>
                <div>Artist</div>
            </div>
        </li>`;
    }

    Array.from(document.querySelectorAll(".songList li")).forEach((e, i) => {
        e.addEventListener("click", () => {
            playMusic(songs[i]);
        });
    });

    return songs;
}


const playMusic = (track, pause = false) => {
    currentSong.src = `${currFolder}/` + track;

    if (!pause) {
        currentSong.play();
        play.src = "images/pause.svg";
    }

    document.querySelector(".songinfo").innerHTML = track;
    document.querySelector(".songtime").innerHTML = "00:00 / 00:00";
}


async function displayAlbums() {
    let cardContainer = document.querySelector(".cardContainer");

    let folders = ["ncs", "bollywood", "remix", "lofi", "pop", "rock", "sad", "mix", "edm", "chill"];

    cardContainer.innerHTML = "";

    folders.forEach(folder => {
        cardContainer.innerHTML += `
        <div data-folder="${folder}" class="card">
            <div class="play">▶</div>
            <img src="songs/${folder}/cover.png" width="100%">
        </div>`;
    });

    
    Array.from(document.getElementsByClassName("card")).forEach(e => {
        e.addEventListener("click", async item => {
            songs = await getSongs(`songs/${item.currentTarget.dataset.folder}`);
            playMusic(songs[0]);
        });
    });
}


async function main() {
    await getSongs("songs/ncs");
    playMusic(songs[0], true);

    await displayAlbums();

    let play = document.getElementById("play");

    play.addEventListener("click", () => {
        if (currentSong.paused) {
            currentSong.play();
            play.src = "images/pause.svg";
        } else {
            currentSong.pause();
            play.src = "images/play.svg";
        }
    });

    currentSong.addEventListener("timeupdate", () => {
        document.querySelector(".songtime").innerHTML =
            `${secondsToMinutesSeconds(currentSong.currentTime)} / ${secondsToMinutesSeconds(currentSong.duration)}`;

        document.querySelector(".circle").style.left =
            (currentSong.currentTime / currentSong.duration) * 100 + "%";
    });

    document.querySelector(".seekbar").addEventListener("click", e => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".circle").style.left = percent + "%";
        currentSong.currentTime = (currentSong.duration * percent) / 100;
    });
}

main();