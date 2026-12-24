import { useState } from 'react'
import './App.css'
import GlobalLogo from './assets/global-logo.svg?react'

function App() {
  return (
    <>
      <div id="page">
        <div id="title-card" className="border border-gray-800">
          <h1 id="title" className="text-4xl mb-4">Uzenet</h1>
          <div id="title-actions" className="flex gap-4">
            <button onClick={ (click) => { console.log("login") } } className="title-button text-green-300">Login</button>
            <button onClick={ (click) => { console.log("register") } } className="title-button">Register</button>
          </div>
        </div>
        <div id="locale-selector">
          <GlobalLogo id="locale-logo" width={16} height={16}/>
        </div>
      </div>
    </>
  )
}

export default App
