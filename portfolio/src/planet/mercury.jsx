import React from 'react'
import mercurypng from '../source/mercury.mp4'
import python from '../logo/python.png'
import html from '../logo/html.png'
import css from '../logo/css.png'
import js from '../logo/js.png'
import react from '../logo/React.png'
import express from '../logo/Expressjs.png'
import mysql from '../logo/mysql.png'


function mercury() {
  return (
    <>
        <main id='mainmercury'>
        <div className="mercuryimg">
            <video src={mercurypng} className='animate mercurypng' loop playsInline autoPlay muted></video>
        </div>

            <div className="glasssssss">
                <h1 className='glass-heading'>Mercury Core</h1>
                <p className='glass-para'>The heat of My Skills</p>
            </div>

            <div className="container">

                <div className="containerData">
                <h3 className='glass-heading'>Forged by experience, fueled by curiosity — these are the tools in my tech arsenal.</h3>
                </div>


            <div className="skills">
                <div className="skill">
                    <div className="logo">
                        <img className='logo' src={python} alt="html" />
                    </div>
                    <div className="data">
                        <div className="nameskill">
                            <p className='name'>Python</p>
                            <div className="bar">
                                <div className="progressbar" style={{width: "87%"}}></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="skill">
                    <div className="logo">
                        <img className='logo' src={html} alt="html" />
                    </div>
                    <div className="data">
                        <div className="nameskill">
                            <p className='name'>HTML5</p>
                            <div className="bar">
                                <div className="progressbar" style={{width: "90%"}}></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="skill">
                    <div className="logo">
                        <img className='logo' src={css} alt="html" />
                    </div>
                    <div className="data">
                        <div className="nameskill">
                            <p className='name'>CSS</p>
                            <div className="bar">
                                <div className="progressbar" style={{width: "85%"}}></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="skill">
                    <div className="logo">
                        <img className='logo' src={js} alt="html" />
                    </div>
                    <div className="data">
                        <div className="nameskill">
                            <p className='name'>Javascript</p>
                            <div className="bar">
                                <div className="progressbar" style={{width: "88%"}}></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="skill">
                    <div className="logo">
                        <img className='logo' src={react} alt="html" />
                    </div>
                    <div className="data">
                        <div className="nameskill">
                            <p className='name'>React</p>
                            <div className="bar">
                                <div className="progressbar" style={{width: "87%"}}></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="skill">
                    <div className="logo">
                        <img className='logo' src={express} alt="html" />
                    </div>
                    <div className="data">
                        <div className="nameskill">
                            <p className='name'>Express.js</p>
                            <div className="bar">
                                <div className="progressbar" style={{width: "86%"}}></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="skill">
                    <div className="logo">
                        <img className='logo' src={mysql} alt="html" />
                    </div>
                    <div className="data">
                        <div className="nameskill">
                            <p className='name'>MySQL</p>
                            <div className="bar">
                                <div className="progressbar" style={{width: "90%"}}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            </div>
        </main>
    </>
  )
}

export default mercury