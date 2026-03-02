import { useMetronome } from './useMetronome'
import './App.css'

function App() {
  const {
    bpm,
    setBpm,
    isRunning,
    toggle,
    BPM_MIN,
    BPM_MAX,
    BPM_PRESETS,
  } = useMetronome(120)

  return (
    <div className="app">
      <header className="header">
        <h1>── .✧ mari's metronome ✧. ──</h1>
      </header>
      <main className="main">
        <div className="bpm-display">
          <span className="bpm-value">{bpm}</span>
          <span className="bpm-unit">bpm</span>
        </div>
        <div className="slider-row">
          <span className="slider-label">{BPM_MIN}</span>
          <input
            type="range"
            min={BPM_MIN}
            max={BPM_MAX}
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            className="slider"
            aria-label="Tempo in BPM"
          />
          <span className="slider-label">{BPM_MAX}</span>
        </div>
        <div className="presets">
          {BPM_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              className={`preset ${bpm === preset ? 'preset-active' : ''}`}
              onClick={() => setBpm(preset)}
            >
              {preset}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={`control ${isRunning ? 'control-stop' : 'control-start'}`}
          onClick={toggle}
          aria-pressed={isRunning}
          aria-label={isRunning ? 'Stop metronome' : 'Start metronome'}
        >
          {isRunning ? 'stop' : 'start'}
        </button>
      </main>
    </div>
  )
}

export default App
