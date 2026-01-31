import React from 'react'
import BattleField from './components/BattleField'

function App() {
  return (
    <div className="app">
      <header className="app__header">
        <div>
          <p className="app__eyebrow">Terrible Teddies Battle Lab</p>
          <h1>Terrible Teddies</h1>
          <p className="app__subtitle">
            Pick a teddy, stack your gear, and unleash adorable chaos.
          </p>
        </div>
        <div className="app__tips">
          <h2>How to play</h2>
          <ul>
            <li>Select a card from your hand.</li>
            <li>Play it if you have enough energy.</li>
            <li>End turn to recharge and draw a fresh option.</li>
          </ul>
        </div>
      </header>
      <main className="app__main">
        <BattleField />
      </main>
      <footer className="app__footer">
        <span>Built for the Terrible Teddies arena — stay cuddly, stay fierce.</span>
      </footer>
    </div>
  )
}

export default App
