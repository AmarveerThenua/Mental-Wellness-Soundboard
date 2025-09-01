// Mental Wellness Soundboard - JavaScript

class Soundboard {
  constructor() {
    this.sounds = {};
    this.playingSounds = new Set();
    this.volume = 0.5;
    this.timer = null;
    this.timerDuration = 0;

    this.init();
  }

  init() {
    this.setupSounds();
    this.setupEventListeners();
    this.loadSettings();
  }

  setupSounds() {
    // ✅ Use local assets instead of external URLs
    const soundSources = {
      rain: "assets/real-rain-sound-379215.mp3",
      ocean: "assets/soothing-ocean-waves-372489.mp3",
      forest: "assets/forest-ambience-296528.mp3",
      fire: "assets/crackling fire.mp3", // you can add new ones here
      whitenoise: "assets/white noise.mp3",
      meditation: "assets/meditation.mp3",
    };

    // Create audio objects for each sound
    Object.keys(soundSources).forEach((soundName) => {
      const audio = new Audio();
      audio.src = soundSources[soundName];
      audio.loop = true;
      audio.volume = this.volume;

      audio.addEventListener("error", () => {
        this.handleAudioError(soundName);
      });

      this.sounds[soundName] = audio;
    });
  }

  setupEventListeners() {
    // Play button event listeners
    document.querySelectorAll(".play-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const soundName = e.target.closest(".play-btn").dataset.sound;
        this.toggleSound(soundName);
      });
    });

    // Volume control
    const volumeSlider = document.getElementById("volume");
    const volumeValue = document.querySelector(".volume-value");

    volumeSlider.addEventListener("input", (e) => {
      this.volume = e.target.value / 100;
      volumeValue.textContent = `${e.target.value}%`;
      this.updateAllVolumes();
      this.saveSettings();
    });

    // Stop all button
    document.querySelector(".stop-all-btn").addEventListener("click", () => {
      this.stopAllSounds();
    });

    // Keyboard shortcuts (1–3 for sounds)
    document.addEventListener("keydown", (e) => {
      const soundKeys = ["1", "2", "3"];
      const soundNames = ["rain", "ocean", "forest"];

      if (soundKeys.includes(e.key)) {
        const index = soundKeys.indexOf(e.key);
        this.toggleSound(soundNames[index]);
      }
    });
  }

  toggleSound(soundName) {
    const audio = this.sounds[soundName];
    const card = document.querySelector(`[data-sound="${soundName}"]`);
    const btn = card.querySelector(".play-btn");
    const icon = btn.querySelector("i");

    if (this.playingSounds.has(soundName)) {
      audio.pause();
      audio.currentTime = 0;
      this.playingSounds.delete(soundName);
      card.classList.remove("playing");
      btn.classList.remove("playing");
      icon.className = "fas fa-play";
    } else {
      audio
        .play()
        .then(() => {
          this.playingSounds.add(soundName);
          card.classList.add("playing");
          btn.classList.add("playing");
          icon.className = "fas fa-pause";
        })
        .catch((error) => {
          console.error("Error playing sound:", error);
          this.showNotification(
            "Error playing sound. Please try again.",
            "error"
          );
        });
    }

    this.saveSettings();
  }

  stopAllSounds() {
    Object.keys(this.sounds).forEach((soundName) => {
      const audio = this.sounds[soundName];
      audio.pause();
      audio.currentTime = 0;

      const card = document.querySelector(`[data-sound="${soundName}"]`);
      const btn = card.querySelector(".play-btn");
      const icon = btn.querySelector("i");

      card.classList.remove("playing");
      btn.classList.remove("playing");
      icon.className = "fas fa-play";
    });

    this.playingSounds.clear();
  }

  updateAllVolumes() {
    Object.values(this.sounds).forEach((audio) => {
      audio.volume = this.volume;
    });
  }

  handleAudioError(soundName) {
    this.showNotification(`Failed to load ${soundName} sound.`, "error");
  }

  showNotification(message, type = "info") {
    const notification = document.createElement("div");
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    Object.assign(notification.style, {
      position: "fixed",
      top: "20px",
      right: "20px",
      padding: "12px 20px",
      borderRadius: "8px",
      color: "white",
      fontWeight: "500",
      zIndex: "1000",
    });

    const colors = {
      info: "#667eea",
      error: "#f56565",
      success: "#48bb78",
    };
    notification.style.backgroundColor = colors[type] || colors.info;

    document.body.appendChild(notification);

    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 3000);
  }

  saveSettings() {
    const settings = {
      volume: this.volume,
      playingSounds: Array.from(this.playingSounds),
    };
    localStorage.setItem("soundboard-settings", JSON.stringify(settings));
  }

  loadSettings() {
    const saved = localStorage.getItem("soundboard-settings");
    if (saved) {
      try {
        const settings = JSON.parse(saved);

        if (settings.volume !== undefined) {
          this.volume = settings.volume;
          document.getElementById("volume").value = this.volume * 100;
          document.querySelector(".volume-value").textContent = `${Math.round(
            this.volume * 100
          )}%`;
          this.updateAllVolumes();
        }
      } catch (error) {
        console.error("Error loading settings:", error);
      }
    }
  }
}

// Initialize the soundboard when the page loads
document.addEventListener("DOMContentLoaded", () => {
  new Soundboard();
});
