import React from 'react'
import earthpng from '../source/glob.mp4'
import spacesuit from '../assets/spacesuit.png'
import clouding from '../assets/thoughtbubble.png' 

function earth() {
  return (
    <>
    <video src={earthpng} className='animate earthpng' loop playsInline autoPlay muted></video>
    <main id='mainEarth'>
        {/* <div className="glass"><h1 className='heading'>Exploring the Digital Universe.</h1></div> */}
        <div className="glasssssss">
          <h1 className='earth-heading glass-heading'>Welcome to Mission Control</h1>
        {/* <p className='glass-para'>Broadcating from Earth</p> */}
        </div>

        <div className="earth">
          <div className="earthTxt">
            <div><h3 className='heading'>Hi, I'm <br /><div className="typewriter">Abdulla Shaikh </div><p className='para'>A cosmic coder on a mission to <br />create and inspire. <br />Welcome to my corner of world.</p></h3></div>
            <div className="btns">
              <button className='btn-me'><a id='earthBtn' href="#mainmercury"><h3>MERCURY</h3><p className='paraBtn'>Core Skill</p></a></button>
              <button className='btn-me'><a id='earthBtn' href="#mainSaturn"><h3>SATURN</h3><p className='paraBtn'>Experience</p></a></button>
            </div>
          </div>
          <div className="earthTxt">
            <img className='me-img' src={spacesuit} alt="ME" />
            <div className="setcloud"><img className="cloud" src={clouding} /><p className='cloudtxt'>Ah, a cosmic visitor! Welcome aboard.</p>
            </div>
          </div>
        </div>
    </main>
    </>
  )
}

export default earth