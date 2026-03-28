// 1. Select DOM elements
const video = document.getElementById("myVideo");
const audio = document.getElementById("myAudio");
const startBtn = document.getElementById("startBtn");

// 2. Function to play both Video and Audio
// Note: Browsers block audio autoplay until the user clicks something.
function playMedia() {
    if (video) {
        video.play().catch(err => console.log("Video playback failed:", err));
    }
    if (audio) {
        // Audio will start playing after user clicks 'Get Started'
        audio.play().catch(err => console.log("Audio playback failed (interaction required):", err));
    }
}

// 3. Function to pause both media
function pauseMedia() {
    if (video) video.pause();
    if (audio) audio.pause();
}

// 4. Event Listener for 'Get Started' Button
// This fixes the 'Autoplay' issue in modern browsers.
if (startBtn) {
    startBtn.addEventListener("click", () => {
        playMedia();
        console.log("Media started successfully by user click.");
    });
} else {
    console.error("Error: Button with ID 'startBtn' not found in HTML.");
}

// 5. Synchronizing Video and Audio (Sync logic)
if (video && audio) {
    // When video starts playing, play audio too
    video.addEventListener("play", () => {
        audio.play().catch(() => {
            console.log("Waiting for user interaction to play audio.");
        });
    });

    // When video is paused, pause audio too
    video.addEventListener("pause", () => {
        audio.pause();
    });

    // When video ends, pause audio
    video.addEventListener("ended", () => {
        audio.pause();
    });

    // Advanced Sync: Keeps audio timing perfectly matched with video
    video.addEventListener("timeupdate", () => {
        // If the difference between video and audio time is more than 0.3 seconds
        if (Math.abs(video.currentTime - audio.currentTime) > 0.3) {
            audio.currentTime = video.currentTime;
        }
    });
} else {
    // This part prevents the 'Cannot read properties of null' error
    console.error("Error: Could not find 'myVideo' or 'myAudio' elements. Please check your HTML IDs.");
}