import { useState } from 'react'
import envelope1 from './assets/envelope/envelope_1.png'
import envelope2 from './assets/envelope/envelope_2.png'
import envelope3 from './assets/envelope/envelope_3.png'
import envelope4 from './assets/envelope/envelope_4.png'
import envelope5 from './assets/envelope/envelope_5.png'
import './App.css'

const envelopeFrames = [envelope1, envelope2, envelope3, envelope4, envelope5]
const frameDuration = 250
const preloadedEnvelopeFrames = new Set<string>()

envelopeFrames.forEach((frame) => {
  if (preloadedEnvelopeFrames.has(frame)) {
    return
  }

  const link = document.createElement('link')

  link.rel = 'preload'
  link.as = 'image'
  link.href = frame
  document.head.appendChild(link)
  preloadedEnvelopeFrames.add(frame)
})

function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentFrame, setCurrentFrame] = useState(0)

  const isLayeredEnvelopeVisible = currentFrame >= envelopeFrames.length

  const envelopeFramesIndex = [...Array(envelopeFrames.length).keys()]
  const openEnvelope = () => {
    if (isOpen) return

    setIsOpen(true)

    for (const frame of envelopeFramesIndex) {
      setTimeout(() => {
        setCurrentFrame((frame) => frame + 1)
      }, frameDuration * frame)
    }
  }

  return (
    <main className="page-shell">
      <button
        className={`envelope-button ${isOpen ? 'is-open' : ''}`}
        type="button"
        aria-label={isOpen ? 'Envelope opened' : 'Open envelope'}
        aria-pressed={isOpen}
        onClick={openEnvelope}
      >
        <img
          className={`envelope-back ${isLayeredEnvelopeVisible ? 'is-visible' : ''}`}
          src={envelope5}
          alt=""
          aria-hidden="true"
        />

        <div
          className={`letter ${isLayeredEnvelopeVisible ? 'is-visible' : ''}`}
          aria-hidden={!isLayeredEnvelopeVisible}
        >
          <h1>
            ¡Felicitaciones!
          </h1>
          {/* <p>
            Hola {name}, te has ganado esta plantilla de regalo por participar en el taller de Notion para Comunidades
          </p> */}
        </div>

        <img
          className={`envelope-front ${isLayeredEnvelopeVisible ? 'is-visible' : ''}`}
          src={envelope5}
          alt=""
          aria-hidden="true"
        />

        {currentFrame < envelopeFrames.length && (
          <img
            className="envelope-frame"
            src={envelopeFrames[currentFrame]}
            alt={currentFrame === 0 ? 'Closed envelope' : ''}
            aria-hidden={currentFrame !== 0}
          />
        )}
      </button>
    </main>
  )
}

export default App
