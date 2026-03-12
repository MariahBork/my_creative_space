// audio.js
document.addEventListener("DOMContentLoaded", () => {
  const volumeSlider = document.getElementById("volume");
  const audioPlayer = document.getElementById("lofi-player");

  if (volumeSlider && audioPlayer) {
    // Set initial volume
    audioPlayer.volume = volumeSlider.value;

    // Update volume when slider changes
    volumeSlider.addEventListener("input", () => {
      audioPlayer.volume = volumeSlider.value;
    });
  }
});
