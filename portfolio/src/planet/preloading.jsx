import React, { useEffect, useRef } from 'react'
import universe from '../source/universe.mp4'
import Spacesuit from '../assets/spacesuit.png'
import cloud from '../assets/thoughtbubble.png'

function preloading() {
    const videoRef = useRef(null)

    useEffect(()=>{
        if(videoRef.current){
            videoRef.current.playbackRate = 2;
        }
    })
  return (
    <>
    <video src={universe} ref={videoRef} className='universePng bg' autoPlay muted playsInline></video>
    <div className="loading">
        <img src={Spacesuit} className='spacesuit' alt="character" />  
        <img src={cloud} className='bubble' alt="cloud" /> 
        <p className='bubble'>Welcome to my universe — a realm where creativity orbits code and design defies gravity. Strap in as we launch through my work, ideas, and visions, floating among pixels and possibilities. Ready for lift-off?</p>
    </div>
    </>
  )
}

export default preloading