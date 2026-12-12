import gsap from 'gsap'
import React, { useEffect } from 'react'

export default function Stragger() {
      
      useEffect(()=>{
        gsap.fromTo("h1",{
            opacity:0,
            duration:1,
            y:100,
            delay:0.5,
            
        },{
            opacity:1,
            y:-30,
            stagger:-0.2
            // duration:2,
            // delay:1
        })
      },[])
  return (
    <div>
        <h1 >JAY</h1>
        <h1  >Shree</h1>
        <h1  >Ram</h1>
    </div>
  )
}
