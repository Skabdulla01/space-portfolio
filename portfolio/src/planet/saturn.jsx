import React, { useState } from 'react'
import saturnpng from '../source/saturn.mp4'
import output from '../output/ccoutput.JPG'
import Vehicle from '../output/Vehicle Accident Detection.jpeg'
import coolie1 from '../output/coolie1.jpeg'
import coolielogin from '../output/coolielogin.jpeg'
import coolie6 from '../output/coolie6.jpeg'
import coolie5 from '../output/coolie5.jpeg'
import coolie4 from '../output/coolie4.jpeg'
import coolie3 from '../output/coolie3.jpeg'
import coolie2 from '../output/coolie2.jpeg'
import coolie7 from '../output/coolie7.jpeg'
import coolie8 from '../output/coolie8.jpeg'

function saturn() {
  const [exit,setexit]=useState("none")
  const [otp,setotp]=useState()
  const [count, setcount] = useState(0)
  const [slide, setslide] = useState("none")

  const coolie =[coolie1,coolielogin,coolie6,coolie5,coolie4,coolie3,coolie2,coolie7,coolie8]

  const del = ()=>{
    setexit("none")
    setslide("none")
  }

  const outputSelect = (n)=>{
    setexit("")
    if (n==="cc") {
      setotp(output)
    }
    else if(n==="Vehicle"){
      setotp(Vehicle)
    }
    else if(n==="coolie"){
      setotp(coolie[count])
      setslide("")
    }
    
  }
  const rightSide =()=>{
    console.log(count)
    
        setotp(coolie[count])
        if (count===8) {
          setcount(0)
        }
        else{
          setcount(count+1)
        }
        
      }

  const leftSide =()=>{
    console.log(count)
    
        setotp(coolie[count])
        if (count===0) {
          setcount(8)
        }
        else{
        setcount(count-1)
        }
      }
  return (
    <>
      <video src={saturnpng} className='animate Saturnpng' loop playsInline autoPlay muted></video>
      <main id="mainSaturn">
        <div className="glasssssss">
          <h1 className='sat-heading glass-heading'>Saturn's Rings</h1>
          <p className='sat-heading glass-para'>My Orbit of Experience</p>
      </div>

      <div className="saturnDetail">
      <div className="skills containerSaturn">
        <div className="projectDetail">
          <div className="projectDesc">
            <div className="projectName">
              <h3 className='saturnHeading'>Coolie App</h3>
              <p className='saturnPara'>React Express MySQL</p>
            </div>
            <a onClick={()=>outputSelect("coolie")} className='sat-heading saturnPara'>Launch</a>
          </div>
        </div>

        <div className="projectDetail">
          <div className="projectDesc">
            <div className="projectName">
              <h3 className='saturnHeading'>Vehicle Accident Detection</h3>
              <p className='saturnPara'>ML Python React</p>
            </div>
            <a onClick={()=>outputSelect("Vehicle")} className='sat-heading saturnPara'>Launch</a>
          </div>
        </div>

        <div className="projectDetail">
          <div className="projectDesc">
            <div className="projectName">
              <h3 className='saturnHeading'>Currency Converter</h3>
              <p className='saturnPara'>React Express MySQL</p>
            </div>
            <a onClick={()=>outputSelect("cc")} className='sat-heading saturnPara'>Launch</a>
          </div>
        </div>

        <div className="projectDetail">
          <div className="projectDesc">
            <div className="projectName">
              <h3 className='saturnHeading'>Rock paper scissor</h3>
              <p className='saturnPara'>HTML CSS JS</p>
            </div>
            <a href='https://skabdulla01.github.io/justGame/' target="_blank" className='sat-heading saturnPara'>Launch</a>
          </div>
        </div>
      </div>

      <div className="projectLaunch" style={{display: exit}}>
        <button onClick={del} className='btnLaunch'>X</button>
        <img src={otp} className="projectLaunch" />
        <button style={{display: slide}} className="leftSide btn-otp" onClick={()=>leftSide()}><i className="fas fa-caret-left"></i></button>
        <button style={{display: slide}} className="rightSide btn-otp" onClick={()=>rightSide()}><i className="fas fa-caret-right"></i></button>
      </div>

        <div className="containerData">
          <h3 className='sat-heading glass-heading'>Each ring tells a story — a loop of learning, growth, and real-world application.</h3>
          </div>
      </div>
      </main>
    </>
  )
}

export default saturn