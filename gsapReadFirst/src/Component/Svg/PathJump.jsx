import gsap from 'gsap';
import React, { useEffect, useRef } from 'react'

export default function PathJump() {
    const refBox = useRef();
    useEffect(() => {
        const box = refBox.current;
        function handleMouse(dets) {
            let path = `M 10 100 Q ${dets.x} ${dets.y} 990 90 `;
            gsap.to('#Svgg path', {
                duration: 1,
                attr: { d: path }
            })
            const rect=box.getBoundingClientRect();
            
            
            gsap.to('#curser',{
                x:dets.x-rect.left-7.5,
                y:dets.y-rect.top-7.5,
                ease: "elastic.out(1,0.2)",
                duration:1
            })
        }
        function handleLeave() {
            let path = `M 10 100 Q 500 100 990 90 `;
            gsap.to('#Svgg path', {
                duration: 1,
                attr: { d: path },
                ease: "bounce.out",
            })
        }
        box.addEventListener('mousemove', handleMouse);
        box.addEventListener('mouseleave', handleLeave)
        return () => {
            box.removeEventListener('mousemove', handleMouse)
            box.removeEventListener('mouseleave', handleLeave)
        }
    }, [])



    return (
        <div style={{
            width: "90vw",
            height: "300px",
            
            position:'relative',
            overflow:'hidden'
        }}
            ref={refBox} >
            <svg id='Svgg' width={'100%'} height={'300'}>
                <path d='M 10 100 Q 500 100 990 100 ' strokeWidth={'2px'} stroke='white' fill='transparent' />
            </svg>
            <div id='curser' style={{
                width: '15px',
                height: '15px',
                backgroundColor: 'white',
                borderRadius: '50%',
                position: 'absolute',
                top:'2%',
            }}>

            </div>
        </div>
    )
}
