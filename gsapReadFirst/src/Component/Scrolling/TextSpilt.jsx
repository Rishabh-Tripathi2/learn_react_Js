import gsap from 'gsap';
import React, { useEffect, useRef } from 'react'

export default function TextSpilt() {
  const refText = useRef();
  useEffect(() => {
   const element = refText.current;
    const splitted = element.innerText.split("");
    const half = Math.floor(splitted.length / 2);

   
    const cluster = splitted
      .map((char, idx) =>
        idx < half
          ? `<span class="a">${char}</span>`
          : `<span class="b">${char}</span>`
      )
      .join("");

    element.innerHTML = cluster;
    gsap.from('div .a',{
        opacity:0,
        duration:1.3,
        y:50,
        stagger:0.1
    })
    gsap.from('div .b',{
        opacity:0,
        duration:1.3,
        y:50,
        stagger:-0.1
    })
  }, [])
  return (
    <div ref={refText} style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize:'40px',
      fontWeight:600,
      fontStyle:'italic',
      marginTop:100
    }} >

      RISHABH-TRIPATHI

    </div>
  )
}
