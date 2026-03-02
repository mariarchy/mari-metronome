import { useCallback, useEffect, useRef, useState } from 'react'

const BPM_MIN = 40
const BPM_MAX = 240
const BPM_PRESETS = [60, 80, 100, 120, 140, 160] as const

/** One quarter-note click per beat. Subdivisions (eighth, sixteenth, triplets) can be added later. */
function createClick(ctx: AudioContext): AudioBufferSourceNode {
  const sampleRate = ctx.sampleRate
  const length = Math.ceil(0.02 * sampleRate) // 20ms click
  const buffer = ctx.createBuffer(1, length, sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) {
    const t = i / sampleRate
    data[i] = Math.sin(2 * Math.PI * 880 * t) * Math.exp(-t * 80)
  }
  const source = ctx.createBufferSource()
  source.buffer = buffer
  return source
}

export function useMetronome(initialBpm = 120) {
  const [bpm, setBpm] = useState(() =>
    Math.max(BPM_MIN, Math.min(BPM_MAX, initialBpm))
  )
  const [isRunning, setIsRunning] = useState(false)
  const ctxRef = useRef<AudioContext | null>(null)
  const nextClickTimeRef = useRef(0)
  const rafRef = useRef<number>(0)
  const bpmRef = useRef(bpm)
  bpmRef.current = bpm

  const scheduleClicks = useCallback(() => {
    const ctx = ctxRef.current
    if (!ctx) return

    const now = ctx.currentTime
    const intervalSec = 60 / bpmRef.current

    if (nextClickTimeRef.current < now) {
      nextClickTimeRef.current = now
    }

    while (nextClickTimeRef.current < now + 0.2) {
      const click = createClick(ctx)
      const gain = ctx.createGain()
      gain.gain.value = 0.4
      click.connect(gain)
      gain.connect(ctx.destination)
      click.start(nextClickTimeRef.current)
      click.stop(nextClickTimeRef.current + 0.02)
      nextClickTimeRef.current += intervalSec
    }

    rafRef.current = requestAnimationFrame(scheduleClicks)
  }, [])

  useEffect(() => {
    if (!isRunning || !ctxRef.current) return
    rafRef.current = requestAnimationFrame(scheduleClicks)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [isRunning, scheduleClicks])

  const start = useCallback(() => {
    if (ctxRef.current) return
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
    ctxRef.current = ctx
    nextClickTimeRef.current = ctx.currentTime
    setIsRunning(true)
  }, [])

  const stop = useCallback(() => {
    setIsRunning(false)
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = 0
    }
    if (ctxRef.current) {
      ctxRef.current.close()
      ctxRef.current = null
    }
  }, [])

  const setBpmClamped = useCallback((value: number) => {
    setBpm(Math.round(Math.max(BPM_MIN, Math.min(BPM_MAX, value))))
  }, [])

  const toggle = useCallback(() => {
    if (isRunning) stop()
    else start()
  }, [isRunning, start, stop])

  return {
    bpm,
    setBpm: setBpmClamped,
    isRunning,
    start,
    stop,
    toggle,
    BPM_MIN,
    BPM_MAX,
    BPM_PRESETS,
  }
}
