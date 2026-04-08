class AudioManager {
    constructor() {
        this.ctx = null;
    }

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    resume() {
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    playTone(freq, type, duration, vol = 0.1) {
        // storage is available globally now
        if (!storage.get('sfx')) return;
        this.init();
        this.resume();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        
        gain.gain.setValueAtTime(vol, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + duration);
    }

    playMatch() {
        this.playTone(523.25, 'sine', 0.1); // C5
        setTimeout(() => this.playTone(659.25, 'sine', 0.2), 100); // E5
    }

    playError() {
        this.playTone(150, 'sawtooth', 0.3, 0.2);
    }

    playSelect() {
        this.playTone(440, 'sine', 0.1, 0.05); // A4
    }

    playWin() {
        [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
            setTimeout(() => this.playTone(freq, 'sine', 0.3, 0.1), i * 150);
        });
    }

    playLose() {
        [440, 392, 349, 329.63].forEach((freq, i) => {
            setTimeout(() => this.playTone(freq, 'sawtooth', 0.3, 0.1), i * 200);
        });
    }
}

const audio = new AudioManager();
