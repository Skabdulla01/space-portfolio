import { useState } from 'react'
import galaxypng from './source/galaxy.mp4'
import Earth from './planet/earth'
import Mercury from './planet/mercury'
import Saturn from './planet/saturn'
import Mars from './planet/mars'
import Moon from './planet/moon'
import Preloading from './planet/preloading'

function App() {

  return (
    <>
      <div className="planet">
      <video className='bg' loop autoPlay muted playsInline src={galaxypng}></video>
      
        <div className="pages"><Earth/></div>
        <div className="pages"><Mercury/></div>
        <div className="pages"><Saturn /></div>
        <div className="pages"><Moon /></div>
        <div className="pages"><Mars /></div>
        {/* <Preloading /> */}
      </div>

    </>
  )
}

export default App
