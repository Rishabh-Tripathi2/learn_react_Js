import gsap from 'gsap'
import React from 'react'

export default function TweenObject() {
    let teeenObj=gsap.to("div",{
        duration:1,
        delay:1,
        x:120,
        y:100
    });
    console.log(teeenObj);
    
  return (
    <div style={{
        border:'1px solid black',
        width:100,
        height:100,
        backgroundColor:'red'
    }}> 

    </div>
  )
}
