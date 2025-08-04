import React, { useState } from 'react'
import moonpng from '../source/moon.mp4'
import justgame from '../output/justgame.png'
import output2 from '../output/calculater.JPG'
import output3 from '../output/ccoutput.JPG'
function moon() {
    const [slide, setslide] = useState(0)
    const [skill,setskill] = useState(["HTML5","CSS3","JAVASCRIPT"])
    const [dis1,setdis1] = useState("none")
    const [dis2,setdis2] = useState("")





    const rightSlide=()=>{
        if(slide===-100){
            setslide(slide-100)
            setdis2("none")
            if(slide===-100){
                setskill(["REACT","EXPRESS","MySQL"])
            }
            else{
                setskill(["HTML5","CSS3","JAVASCRIPT"])

            }
        }
        else{
            setslide(slide-100)
            setdis1("")
            if(slide===-100){
                setskill(["REACT","EXPRESS","MySQL"])
            }
            else{
                setskill(["HTML5","CSS3","JAVASCRIPT"])
            }
        }
    }

    const leftSlide=()=>{
        if(slide===-100){
            setslide(slide+100)
            setdis1("none")
            if(slide===0){
                setskill(["REACT","EXPRESS","MySQL"])
            }
            else{
                setskill(["HTML5","CSS3","JAVASCRIPT"])
            }
            
            
        }
        else{
            setslide(slide+100)
            setdis2("")
            if(slide===0){
                setskill(["REACT","EXPRESS","MySQL"])
            }
            else{
                setskill(["HTML5","CSS3","JAVASCRIPT"])
            }
        }
    }

  return (
    <>
    <div className="moonimg mercuryimg">
        <video src={moonpng} className='moonpng mercurypng' loop playsInline autoPlay muted></video>
    </div>
    <main id="mainMoon">
        <div className="glasssssss">
        <h1 className='moon-heading glass-heading'>Lunar Landings</h1>
        <p className='moon-heading glass-para'>The heat of My Skills</p>
        </div>

        <div className="container">
            <div className="containerData">
                <h3 className='moon-heading glass-heading'>Here are the milestones from my journey through the tech cosmos.</h3>
            </div>

            <div className="animate outputs">
                <img src={justgame} className='output' style={{transform: `translateX(${slide}%)`}} alt="Output" />
                <img src={output2} className='output' style={{transform: `translateX(${slide}%)`}} alt="Output" />
                <img src={output3} className='output' style={{transform: `translateX(${slide}%)`}} alt="Output" />

                <div className="opDetail">
                    {skill.map((skill, index) => (
                      <h3 key={index} className="opSkill">{skill}</h3>
                    ))}
                </div>

                <button className="leftSide nextOp" style={{display: `${dis1}`}} onClick={leftSlide}><i className="fas fa-caret-left"></i></button>
                <button className="rightSide nextOp" style={{display: `${dis2}`}} onClick={rightSlide}><i className="fas fa-caret-right"></i></button>
            </div>
        </div>

        
    </main>
    </>
  )
}

export default moon

