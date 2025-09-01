# Mental Wellness Soundboard 🌸

A beautiful, calming web application designed to promote relaxation and reduce stress through soothing ambient sounds. Built with HTML, CSS, and JavaScript, this soundboard offers a peaceful escape for mental wellness anytime, anywhere.

## ✨ Features

### 🎵 Soothing Sounds
- **Rain**: Gentle raindrops for a peaceful atmosphere
- **Ocean Waves**: Calming sea sounds to wash away stress
- **Forest**: Nature's symphony with birds and rustling leaves
- **Crackling Fire**: Warm and cozy fireplace ambiance
- **White Noise**: Soothing background for focus and relaxation
- **Meditation**: Peaceful chimes for mindfulness practice

### 🎛️ Interactive Controls
- **Volume Control**: Adjustable volume slider (0-100%)
- **Sleep Timer**: Set automatic stop timer (15min, 30min, 1hr, 1.5hr)
- **Stop All**: Instantly stop all playing sounds
- **Keyboard Shortcuts**: Quick access with number keys 1-6
- **Spacebar**: Stop all sounds instantly

### 🎨 Beautiful Design
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile
- **Smooth Animations**: Elegant hover effects and transitions
- **Calming Color Scheme**: Soothing gradients and soft colors
- **Modern UI**: Clean, intuitive interface with Font Awesome icons

### 💾 Smart Features
- **Settings Persistence**: Remembers your volume and playing sounds
- **Auto-pause**: Pauses sounds when switching browser tabs
- **Loading States**: Visual feedback while sounds load
- **Error Handling**: Graceful handling of audio loading issues
- **Notifications**: Helpful tips and status messages

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (for loading sound files)

### Installation
1. Download or clone this repository
2. Open `index.html` in your web browser
3. Start relaxing! 🧘‍♀️

### Usage
1. **Play Sounds**: Click the play button on any sound card
2. **Mix Sounds**: Play multiple sounds simultaneously for custom ambiance
3. **Adjust Volume**: Use the volume slider to set your preferred level
4. **Set Timer**: Choose a sleep timer if you want sounds to stop automatically
5. **Keyboard Shortcuts**: 
   - Press `1-6` to toggle sounds quickly
   - Press `Spacebar` to stop all sounds

## 📁 Project Structure

```
mental-wellness-soundboard/
├── index.html          # Main HTML structure
├── styles.css          # Beautiful CSS styling
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic structure and accessibility
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **JavaScript (ES6+)**: Object-oriented programming with classes
- **Web Audio API**: Audio playback and control
- **Local Storage**: Settings persistence
- **Font Awesome**: Beautiful icons

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### Audio Sources
The application uses high-quality ambient sounds from free sources. All sounds are looped seamlessly for continuous playback.

## 🎯 Mental Wellness Benefits

This soundboard is designed to support mental wellness through:

- **Stress Reduction**: Calming sounds help lower cortisol levels
- **Better Sleep**: Ambient sounds can improve sleep quality
- **Focus Enhancement**: White noise and nature sounds aid concentration
- **Mindfulness**: Meditation sounds support mindfulness practice
- **Relaxation**: Soothing audio promotes deep relaxation

## 🔧 Customization

### Adding New Sounds
To add new sounds, edit the `soundSources` object in `script.js`:

```javascript
const soundSources = {
    // ... existing sounds
    yourSound: 'path/to/your/sound.mp3'
};
```

### Changing Colors
Modify the CSS variables in `styles.css` to customize the color scheme:

```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --accent-color: #a8e6cf;
}
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Setup
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Font Awesome for beautiful icons
- Google Fonts for the Inter font family
- Free sound resources for ambient audio
- The mental wellness community for inspiration

## 📞 Support

If you have any questions or need support, please open an issue on GitHub.

---

**Take a moment to breathe and relax. Your mental wellness matters.** 🌿

*Built with ❤️ for better mental health* 