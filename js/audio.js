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

  recordStart() {
    this.playTone(660, 0.08, 'sine', 0, 0.18);
    this.playTone(880, 0.11, 'sine', 0.07, 0.2);
  }

  recordStop() {
    this.playTone(740, 0.08, 'sine', 0, 0.16);
    this.playTone(587.33, 0.12, 'sine', 0.07, 0.16);
  }

  medal(tier = 1) {
    if (tier >= 3) {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
        this.playTone(f, i === 4 ? 0.42 : 0.13, 'triangle', i * 0.085, 0.26);
      });
    } else if (tier === 2) {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        this.playTone(f, i === 3 ? 0.32 : 0.12, 'triangle', i * 0.09, 0.24);
      });
    } else {
      this.correct();
    }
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
    const url = rawUrl ? `${rawUrl}?v=6` : null;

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

/**
 * 小回声魔镜：纯前端本地录音 + 实时声波能量 + 老师原声 vs 我的声音对比连播
 * 不上传服务器，兼容 Chrome / Edge / macOS Safari / iOS Safari
 */
class PinyinEchoMirror {
  constructor() {
    this.mediaRecorder = null;
    this.stream = null;
    this.chunks = [];
    this.audioUrl = null;
    this.playbackAudio = null;
    this.audioCtx = null;
    this.analyser = null;
    this.rafId = null;
    this.maxTimer = null;
    this.isRecording = false;
    this.compareTimer = null;
    this.compareSessionId = 0;
  }

  isSupported() {
    return !!(
      navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === 'function' &&
      typeof window.MediaRecorder !== 'undefined'
    );
  }

  pickMimeType() {
    if (typeof window.MediaRecorder === 'undefined' || !MediaRecorder.isTypeSupported) {
      return '';
    }
    const candidates = [
      'audio/mp4',
      'audio/webm;codecs=opus',
      'audio/webm',
      'audio/ogg;codecs=opus'
    ];
    for (const mime of candidates) {
      try {
        if (MediaRecorder.isTypeSupported(mime)) return mime;
      } catch (e) {}
    }
    return '';
  }

  hasRecording() {
    return !!this.audioUrl;
  }

  clearRecording() {
    this.stopAll();
    if (this.audioUrl) {
      try {
        URL.revokeObjectURL(this.audioUrl);
      } catch (e) {}
      this.audioUrl = null;
    }
  }

  stopPlayback() {
    this.compareSessionId++;
    if (this.compareTimer) {
      clearTimeout(this.compareTimer);
      this.compareTimer = null;
    }
    if (this.playbackAudio) {
      try {
        this.playbackAudio.onended = null;
        this.playbackAudio.onerror = null;
        this.playbackAudio.pause();
        this.playbackAudio.currentTime = 0;
      } catch (e) {}
      this.playbackAudio = null;
    }
    if (window.voiceEngine) {
      window.voiceEngine.stop();
    }
  }

  stopAll() {
    this.stopPlayback();
    if (this.isRecording) {
      this.stopRecording();
    }
    this._cleanupStream();
  }

  _cleanupStream() {
    if (this.maxTimer) {
      clearTimeout(this.maxTimer);
      this.maxTimer = null;
    }
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.stream) {
      try {
        this.stream.getTracks().forEach(t => t.stop());
      } catch (e) {}
      this.stream = null;
    }
    if (this.audioCtx) {
      try {
        this.audioCtx.close();
      } catch (e) {}
      this.audioCtx = null;
      this.analyser = null;
    }
  }

  async startRecording({ maxMs = 3600, onStart, onLevel, onTick, onStop, onError } = {}) {
    if (!this.isSupported()) {
      if (onError) onError('NOT_SUPPORTED');
      return;
    }
    this.stopPlayback();
    if (this.isRecording) {
      this.stopRecording();
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });
      this.stream = stream;
      this.chunks = [];

      const mimeType = this.pickMimeType();
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);
      this.mediaRecorder = recorder;

      // 建立实时声波分析，给 4-7 岁小朋友直观的发声反馈
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.audioCtx = new AudioCtx();
          const source = this.audioCtx.createMediaStreamSource(stream);
          this.analyser = this.audioCtx.createAnalyser();
          this.analyser.fftSize = 128;
          source.connect(this.analyser);
        }
      } catch (e) {
        this.analyser = null;
      }

      const startedAt = Date.now();
      let peakLevel = 0;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          this.chunks.push(ev.data);
        }
      };

      recorder.onstop = () => {
        this.isRecording = false;
        const durationMs = Date.now() - startedAt;
        const blobType = recorder.mimeType || mimeType || 'audio/webm';
        const blob = new Blob(this.chunks, { type: blobType });
        this._cleanupStream();

        if (this.audioUrl) {
          try { URL.revokeObjectURL(this.audioUrl); } catch (e) {}
        }
        this.audioUrl = URL.createObjectURL(blob);
        if (onStop) {
          onStop({
            url: this.audioUrl,
            durationMs,
            peakLevel,
            hasVoice: peakLevel > 0.045 || blob.size > 1200
          });
        }
      };

      recorder.onerror = () => {
        this.isRecording = false;
        this._cleanupStream();
        if (onError) onError('RECORD_FAILED');
      };

      this.isRecording = true;
      recorder.start();
      if (onStart) onStart();

      const dataArray = this.analyser ? new Uint8Array(this.analyser.frequencyBinCount) : null;
      const sampleLoop = () => {
        if (!this.isRecording) return;
        let level = 0.25;
        if (this.analyser && dataArray) {
          this.analyser.getByteTimeDomainData(dataArray);
          let sum = 0;
          for (let i = 0; i < dataArray.length; i++) {
            const v = (dataArray[i] - 128) / 128;
            sum += v * v;
          }
          const rms = Math.sqrt(sum / dataArray.length);
          level = Math.min(1, rms * 4.2);
          if (level > peakLevel) peakLevel = level;
        }
        const elapsed = Date.now() - startedAt;
        const remainSec = Math.max(0, (maxMs - elapsed) / 1000);
        if (onLevel) onLevel(level);
        if (onTick) onTick(remainSec, Math.min(1, elapsed / maxMs));
        this.rafId = requestAnimationFrame(sampleLoop);
      };
      sampleLoop();

      this.maxTimer = setTimeout(() => {
        if (this.isRecording) this.stopRecording();
      }, maxMs);
    } catch (err) {
      this.isRecording = false;
      this._cleanupStream();
      const code =
        err && (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError')
          ? 'PERMISSION_DENIED'
          : err && err.name === 'NotFoundError'
            ? 'NO_MIC'
            : 'MIC_ERROR';
      if (onError) onError(code);
    }
  }

  stopRecording() {
    if (this.maxTimer) {
      clearTimeout(this.maxTimer);
      this.maxTimer = null;
    }
    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      try {
        this.mediaRecorder.stop();
      } catch (e) {
        this.isRecording = false;
        this._cleanupStream();
      }
    } else {
      this.isRecording = false;
      this._cleanupStream();
    }
  }

  playMyVoice(onEnd, onError) {
    if (!this.audioUrl) {
      if (onEnd) onEnd();
      return;
    }
    this.stopPlayback();
    const audio = new Audio(this.audioUrl);
    this.playbackAudio = audio;
    audio.onended = () => {
      if (this.playbackAudio === audio) this.playbackAudio = null;
      if (onEnd) onEnd();
    };
    audio.onerror = () => {
      if (this.playbackAudio === audio) this.playbackAudio = null;
      if (onError) onError();
      else if (onEnd) onEnd();
    };
    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (onError) onError();
        else if (onEnd) onEnd();
      });
    }
  }

  /**
   * 老师标准音 -> 短暂停顿 360ms -> 孩子的录音，形成清晰自我听觉校对
   */
  playCompare(referenceText, slow = false, { onPhase, onDone } = {}) {
    this.stopPlayback();
    const sid = ++this.compareSessionId;
    if (onPhase) onPhase('teacher');
    window.voiceEngine.speak(referenceText, slow, () => {
      if (sid !== this.compareSessionId) return;
      if (onPhase) onPhase('gap');
      this.compareTimer = setTimeout(() => {
        if (sid !== this.compareSessionId) return;
        if (!this.audioUrl) {
          if (onDone) onDone();
          return;
        }
        if (onPhase) onPhase('child');
        const audio = new Audio(this.audioUrl);
        this.playbackAudio = audio;
        const finish = () => {
          if (this.playbackAudio === audio) this.playbackAudio = null;
          if (sid !== this.compareSessionId) return;
          if (onPhase) onPhase('done');
          if (onDone) onDone();
        };
        audio.onended = finish;
        audio.onerror = finish;
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(finish);
        }
      }, 360);
    });
  }
}

window.soundFX = new PinyinSoundFX();
window.voiceEngine = new PinyinVoiceEngine();
window.echoMirror = new PinyinEchoMirror();
