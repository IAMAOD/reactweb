import { useState } from 'react'
import './App.css'

function App() {
  return (
   <div className="container mx-auto grid grid-cols-[40%_60%]">
      <div className='sticky top-0'>
        <div>Title</div>
        <div>Nav</div>
        <div>Link</div>
      </div>
      <div>
        <div>About</div>
        <div className= 'mb-40'>Experience</div>
        <div className='mb-40'>Experience</div>
        <div className='mb-40'>Experience</div>
      </div>
    </div>
  )
}

export default App
