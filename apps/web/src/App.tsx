import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  return (
    <>
      <div id="page">
        <div id="title-card" className="border border-gray-800">
          <h1 id="title" className="text-4xl mb-4">Uzenet</h1>
          <div id="title-actions" className="flex gap-4">
            <button className="title-button text-green-300">Login</button>
            <button className="title-button">Register</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
