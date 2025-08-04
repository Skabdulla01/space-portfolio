import React from 'react'
import marspng from '../source/mars.mp4'
import resume from '../assets/resume.pdf'

function mars() {
  return (
    <>
    <div className="animate marsimg">
    <video src={marspng} className='marspng' loop playsInline autoPlay muted></video>
    </div>
    <main id='mainMars'>
      <div className="glasssssss">
          <h1 className='mars-heading glass-heading'>Message to Mars</h1>
          <p className='mars-heading glass-para'>Let's Connect</p>
      </div>

      <div className="saturnDetail">
        <div className="containerData">
        <h3 className='mars-heading glass-heading'>Drop a signal across the stars — I'm always open to new missions.</h3>
        </div>
        <div className="box skills">

            <div className="mars-heading saturnHeading"><i className="fas fa-envelope"></i> Email: skabdullask80@gmail.com</div>
            <div className="mars-heading saturnHeading"><i className="fas fa-phone-alt"></i> Phone: 845409XXXX</div>
            <div className="mars-heading saturnHeading"><i className="fas fa-map-marker-alt"></i> Location: Navi mumbai</div>
            <div className="mars-heading saturnHeading"><i className="fab fa-linkedin"></i> Linkdin: <a className="saturnHeading mars-heading" href="https://www.linkedin.com/in/abdulla-shaikh-b5039a2a0" target="_blank">Abdulla Shaikh</a></div>
            <div className="mars-heading saturnHeading"><i className="fab fa-github"></i> Github: <a className="saturnHeading mars-heading" href="https://github.com/Skabdulla01" target="_blank">Skabdulla01</a></div>
            <div className="mars-heading saturnHeading"><i className="fas fa-file"></i> Resume: <i className="fa fa-download"></i> <a className="mars-heading" href={resume} download="resume.pdf">Download</a></div>

            
        </div>
      </div>
    </main>
    </>
  )
}

export default mars