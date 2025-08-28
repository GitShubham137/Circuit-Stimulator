import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Canvas from './canvas/Canvas'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='h-screen w-100%'>
      <Canvas/>
    </div>
  )
}

export default App
