import gsap from 'gsap'
import React, { useEffect, useRef } from 'react'

export default function BasicFromToEtc() {
  const refBox1 = useRef();
  const refBox2 = useRef();
  const refBox3 = useRef();
  useEffect(() => {
    gsap.to(refBox1.current, {
      x: 200,
      borderRadius: '60%',
      backgroundColor: 'gold',
      duration: 0.8,
      delay: 0.5,
      repeat: -1,
      yoyo: true,
      rotate: 360
    })
    gsap.to(refBox2.current, {
      x: 200,
      borderRadius: '20% 60% 45%',
      backgroundColor: 'green',
      duration: 2,
      delay: 0.2,
      repeat: -1,
      yoyo: true,
      rotate: 90
    })

    gsap.to(refBox3.current, {
      x: 200,
      borderRadius: '30%',
      backgroundColor: 'blue',
      duration: 0.6,
      delay: 1,
      repeat: -1,
      yoyo: true,
      rotate: 270
    })

  }, [])
  return (
    <>
      <div style={{
        width: '100px',
        height: 80,
        backgroundColor: 'teal',
        borderRadius: '10px',
        margin: '10px'
      }}
        ref={refBox1}
      >
        first
      </div>
      <div ref={refBox2} style={{
        width: '100px',
        height: 90,
        backgroundColor: 'plum',
        borderRadius: '10px',
        margin: '10px'
      }}>Second</div>
      <div style={{
        width: '100px',
        height: 80,
        backgroundColor: 'hotpink',
        borderRadius: '10px',
        margin: '10px'
      }} ref={refBox3} >Third</div>
    </>

  )
}
