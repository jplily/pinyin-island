/**
 * 拼音冒险岛 - 音频与音效引擎
 * 优先播放预生成的晓晓 Neural 标准普通话 MP3，失败时优雅降级至浏览器 TTS
 */

class PinyinSoundFX {
  constructor() {
    this.ctx = null;
  }

  ensureCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  playTone(freq, duration = 0.12, type = 'triangle', startOffset = 0, volume = 0.22) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  click() {
    this.playTone(780, 0.06, 'sine', 0, 0.14);
  }

  correct() {
    this.playTone(523.25, 0.12, 'triangle', 0, 0.24);
    this.playTone(659.25, 0.12, 'triangle', 0.09, 0.24);
    this.playTone(783.99, 0.22, 'triangle', 0.18, 0.26);
  }

  wrong() {
    this.playTone(280, 0.14, 'sine', 0, 0.18);
    this.playTone(220, 0.18, 'sine', 0.12, 0.18);
  }

  fanfare() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, i === 3 ? 0.36 : 0.14, 'triangle', i * 0.1, 0.26);
    });
  }

  feed() {
    this.playTone(440, 0.09, 'sine', 0, 0.2);
    this.playTone(660, 0.12, 'sine', 0.09, 0.22);
    this.playTone(880, 0.18, 'triangle', 0.18, 0.24);
  }
}

class PinyinVoiceEngine {
  constructor() {
    this.synth = window.speechSynthesis || null;
    this.currentAudio = null;
    this.cache = new Map();
    this.chineseVoice = null;
    this.recognition = null;
    this.isListening = false;
    this.initVoices();
    this.initRecognition();
  }

  initVoices() {
    if (!this.synth) return;
    const load = () => {
      const voices = this.synth.getVoices();
      this.chineseVoice =
        voices.find(v => v.lang.replace('_', '-').startsWith('zh-CN')) ||
        voices.find(v => v.lang.startsWith('zh')) ||
        null;
    };
    load();
    if (this.synth.onvoiceschanged !== undefined) {
      this.synth.onvoiceschanged = load;
    }
  }

  initRecognition() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) return;
    try {
      this.recognition = new SpeechRec();
      this.recognition.lang = 'zh-CN';
      this.recognition.continuous = false;
      this.recognition.interimResults = false;
      this.recognition.maxAlternatives = 3;
    } catch (e) {
      this.recognition = null;
    }
  }

  stop() {
    if (this.currentAudio) {
      try {
        this.currentAudio.onended = null;
        this.currentAudio.onerror = null;
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch (e) {}
      this.currentAudio = null;
    }
    if (this.synth) {
      this.synth.cancel();
    }
  }

  speak(text, slow = false, onEnd = null) {
    this.stop();
    const manifest = window.AUDIO_MANIFEST || {};
    const entry = manifest[text];
    const rawUrl = entry ? (slow ? entry.slow : entry.normal) : null;
    const url = rawUrl ? `${rawUrl}?v=3` : null;

    if (url) {
      let audio = this.cache.get(url);
      if (!audio) {
        audio = new Audio(url);
        audio.preload = 'auto';
        this.cache.set(url, audio);
      }

      let doneFlag = false;
      const finish = () => {
        if (doneFlag) return;
        doneFlag = true;
        if (this.currentAudio === audio) this.currentAudio = null;
        if (onEnd) onEnd();
      };
      const fallback = () => {
        if (doneFlag) return;
        doneFlag = true;
        if (this.currentAudio === audio) this.currentAudio = null;
        this._fallbackTTS(text, slow, onEnd);
      };

      audio.currentTime = 0;
      audio.onended = finish;
      audio.onerror = fallback;
      this.currentAudio = audio;

      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => fallback());
      }
      return;
    }

    this._fallbackTTS(text, slow, onEnd);
  }

  _fallbackTTS(text, slow = false, onEnd = null) {
    if (!this.synth) {
      if (onEnd) onEnd();
      return;
    }
    this.synth.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'zh-CN';
    if (this.chineseVoice) utter.voice = this.chineseVoice;
    utter.rate = slow ? 0.62 : 0.88;
    utter.pitch = 1.0;
    if (onEnd) {
      utter.onend = onEnd;
      utter.onerror = onEnd;
    }
    this.synth.speak(utter);
  }

  listen(onResult, onError, onStart, onEnd) {
    if (!this.recognition) {
      if (onError) onError('NOT_SUPPORTED');
      return;
    }
    if (this.isListening) {
      try { this.recognition.abort(); } catch (e) {}
    }
    this.recognition.onstart = () => {
      this.isListening = true;
      if (onStart) onStart();
    };
    this.recognition.onresult = (e) => {
      const list = [];
      const res = e.results[0];
      for (let i = 0; i < res.length; i++) {
        list.push(res[i].transcript.trim());
      }
      this.isListening = false;
      if (onResult) onResult(list);
    };
    this.recognition.onerror = (e) => {
      this.isListening = false;
      if (onError) onError(e.error);
    };
    this.recognition.onend = () => {
      this.isListening = false;
      if (onEnd) onEnd();
    };
    try {
      this.recognition.start();
    } catch (e) {
      this.isListening = false;
      if (onError) onError('START_FAILED');
    }
  }
}

window.soundFX = new PinyinSoundFX();
window.voiceEngine = new PinyinVoiceEngine();
