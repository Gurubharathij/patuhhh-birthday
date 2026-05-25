class HeartbeatAudioEngine {
  constructor() {
    this.audioCtx = null;
    this.bpm = 60;
    this.volume = 0.25;
    this.isPlaying = false;
    this.timerId = null;
    this.nextBeatTime = 0;
  }

  init() {
    if (!this.audioCtx) {
      // Create audio context supporting prefix in older Safari browsers
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    }
  }

  playBeat(time) {
    if (!this.audioCtx) return;

    // First pulse: Lub (low frequency, soft)
    this.pulse(time, 52, 0.12, this.volume);
    
    // Second pulse: Dub (slightly higher frequency, slightly louder, shortly after)
    this.pulse(time + 0.18, 58, 0.12, this.volume * 1.25);
  }

  pulse(time, frequency, duration, vol) {
    if (!this.audioCtx) return;

    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      const filter = this.audioCtx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, time);
      // Soft pitch decay
      osc.frequency.exponentialRampToValueAtTime(frequency * 0.75, time + duration);

      // Smooth click-free volume envelope
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(vol, time + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

      // Deep muffled lowpass filter to sound realistic like a heartbeat inside a chest
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(75, time);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start(time);
      osc.stop(time + duration + 0.05);
    } catch (e) {
      console.warn("Heartbeat playback issue:", e);
    }
  }

  start() {
    this.init();
    if (!this.audioCtx) return;
    if (this.isPlaying) return;
    
    this.isPlaying = true;
    
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    this.nextBeatTime = this.audioCtx.currentTime;
    this.schedulerLoop();
  }

  schedulerLoop() {
    if (!this.isPlaying || !this.audioCtx) return;

    const scheduleAheadTime = 0.2; // Schedule beats 200ms in advance
    const lookahead = 50; // Check scheduling every 50ms

    while (this.nextBeatTime < this.audioCtx.currentTime + scheduleAheadTime) {
      this.playBeat(this.nextBeatTime);
      
      const secondsPerBeat = 60.0 / this.bpm;
      this.nextBeatTime += secondsPerBeat;
    }

    this.timerId = setTimeout(() => this.schedulerLoop(), lookahead);
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  setBpm(newBpm) {
    this.bpm = Math.max(40, Math.min(newBpm, 150));
  }

  setVolume(newVolume) {
    this.volume = Math.max(0, Math.min(newVolume, 1));
  }
}

export const HeartbeatEngine = new HeartbeatAudioEngine();
