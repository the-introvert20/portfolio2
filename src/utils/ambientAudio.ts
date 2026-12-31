// Ambient audio player — initialized on explicit user click (autoplay policy safe).
// Public API is identical to the previous synthesizer so all call sites are unchanged:
//   ambientAudio.toggle() → returns true if now playing
//   ambientAudio.play()
//   ambientAudio.pause()
//   ambientAudio.getPlaying()

class AmbientAudioController {
  private audio: HTMLAudioElement | null = null;
  private isPlaying = false;

  private getAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audio) {
      this.audio = new Audio('/audio/atlasaudio-jazz-music-617577.mp3');
      this.audio.loop = true;
      this.audio.preload = 'metadata';
      // Keep isPlaying in sync if the browser pauses for any reason (e.g. tab hidden).
      this.audio.addEventListener('pause', () => { this.isPlaying = false; });
      this.audio.addEventListener('play',  () => { this.isPlaying = true;  });
    }
    return this.audio;
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.pause();
      return false;
    }
    this.play();
    return true;
  }

  public play(): void {
    const a = this.getAudio();
    if (!a) return;
    // play() returns a Promise; swallow AbortError / NotAllowedError silently.
    void a.play().catch(() => {});
    this.isPlaying = true;
  }

  public pause(): void {
    const a = this.getAudio();
    if (!a) return;
    a.pause();
    this.isPlaying = false;
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }
}

export const ambientAudio = new AmbientAudioController();
