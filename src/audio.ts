// src/audio.ts
export type ChimeKind = 'tap' | 'open' | 'close' | 'good' | 'bad' | 'pop'

class AeroAudio {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private analyser: AnalyserNode | null = null
  private data: Uint8Array | null = null
  muted = false

  private ensure(): void {
    if (this.ctx) return
    const AC =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AC) return
    const ctx = new AC()
    this.ctx = ctx
    const master = ctx.createGain()
    master.gain.value = 0
    const analyser = ctx.createAnalyser()
    analyser.fftSize = 64
    master.connect(analyser)
    analyser.connect(ctx.destination)
    this.master = master
    this.analyser = analyser
    this.data = new Uint8Array(analyser.frequencyBinCount)    // open sky pad — C add9, slow breath
    const pad = ctx.createGain()
    pad.gain.value = 0.1
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 900
    pad.connect(lp)
    lp.connect(master)
    ;[261.63, 329.63, 392.0, 587.33].forEach((f, i) => {
      const o = ctx.createOscillator()
      o.type = 'sine'
      o.frequency.value = f
      o.detune.value = i % 2 ? 4 : -3
      const g = ctx.createGain()
      g.gain.value = i === 3 ? 0.35 : 1
      o.connect(g)
      g.connect(pad)
      o.start()
    })
    const lfo = ctx.createOscillator()
    lfo.frequency.value = 0.06
    const lg = ctx.createGain()
    lg.gain.value = 0.04
    lfo.connect(lg)
    lg.connect(pad.gain)
    lfo.start()

    // wind over water
    const len = 2 * ctx.sampleRate
    const buf = ctx.createBuffer(1, len, ctx.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1
    const src = ctx.createBufferSource()
    src.buffer = buf
    src.loop = true
    const bp = ctx.createBiquadFilter()
    bp.type = 'bandpass'
    bp.frequency.value = 500
    bp.Q.value = 0.4
    const ng = ctx.createGain()
    ng.gain.value = 0.05
    src.connect(bp)
    bp.connect(ng)
    ng.connect(master)
    src.start()
    const lfo2 = ctx.createOscillator()
    lfo2.frequency.value = 0.09
    const lg2 = ctx.createGain()
    lg2.gain.value = 220
    lfo2.connect(lg2)
    lg2.connect(bp.frequency)
    lfo2.start()
  }

  async resume(): Promise<void> {
    this.ensure()
    if (!this.ctx) return
    try {
      await this.ctx.resume()
      if (this.master && !this.muted)
        this.master.gain.setTargetAtTime(0.8, this.ctx.currentTime, 0.5)
    } catch {
      /* autoplay blocked; first gesture unlocks */
    }
  }

  setMuted(m: boolean): void {
    this.muted = m
    if (!this.ctx || !this.master) return
    if (m) {
      this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.15)
    } else {
      void this.ctx.resume().then(() => {
        if (this.ctx && this.master)
          this.master.gain.setTargetAtTime(0.8, this.ctx.currentTime, 0.4)
      })
    }
  }

  suspend(): void {
    void this.ctx?.suspend()
  }

  chime(kind: ChimeKind): void {
    if (this.muted) return
    this.ensure()
    const ctx = this.ctx
    if (!ctx || ctx.state !== 'running' || !this.master) return
    const seq: Record<ChimeKind, number[]> = {
      tap: [880],
      open: [660, 990],
      close: [990, 660],
      good: [784, 1175],
      bad: [220, 180],
      pop: [1320],
    }
    seq[kind].forEach((f, i) => {
      const t = ctx.currentTime + i * 0.09
      const o = ctx.createOscillator()
      o.type = 'sine'
      o.frequency.value = f
      const g = ctx.createGain()
      g.gain.setValueAtTime(0, t)
      g.gain.linearRampToValueAtTime(0.12, t + 0.015)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35)
      o.connect(g)
      g.connect(this.master as GainNode)
      o.start(t)
      o.stop(t + 0.4)
    })
  }

  levels(): number[] {
    if (!this.analyser || !this.data || this.muted || this.ctx?.state !== 'running')
      return [0, 0, 0, 0]
    this.analyser.getByteFrequencyData(this.data as Uint8Array<ArrayBuffer>)
    const bands: [number, number][] = [[1, 3], [4, 7], [8, 12], [13, 20]]
    return bands.map(([a, b]) => {
      let s = 0
      for (let i = a; i <= b; i++) s += (this.data as Uint8Array)[i]
      return s / (b - a + 1) / 255
    })
  }
}

export const audio = new AeroAudio()
