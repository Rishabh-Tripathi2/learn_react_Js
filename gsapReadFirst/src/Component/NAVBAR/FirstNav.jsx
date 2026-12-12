import gsap from 'gsap'
import React, { useEffect, useRef } from 'react'

export default function FirstNav() {
    const refOpen = useRef();
    const refClose = useRef();
    let ti = gsap.timeline();
    ti.to("#full", {
        right: '0%',
        duration: 0.3
    })
    ti.from("#full h4", {
        opacity: 0,
        duration: 0.2,
        x: 50,
        stagger: 0.2
    })
    ti.from('#full i', {
        opacity: 0,
        x: 50
    })
    ti.pause();
    useEffect(() => {
        const open = refOpen.current;
        const close = refClose.current;
        open.addEventListener('click', function () {
            ti.play();
        })
        close.addEventListener('click', function () {
            ti.reverse();
        })

        return () => {
            open.removeEventListener('click', function () {
                ti.play();
            })
            close.removeEventListener('click', function () {
                ti.reverse();
            })
        }
    }, [ti])
    return (
        <nav id='main' style={{
            width: '100%',
            backgroundImage: 'url("ss1.png")',
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover'
        }} >
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                }} >
                <h1>TRYPMST</h1>
                <i ref={refOpen} class="fa-solid fa-bars"></i>
            </div>
            <div id='full' style={{
                fontFamily: 'monospace',
                fontStyle: 'italic',
                width: '40%',
                height: '100%',
                position: 'absolute',
                backgroundColor: 'rgba(255, 255, 255, 0.64)',
                top: 0,
                right: '-40%',
                backdropFilter: blur('12px'),
                paddingTop: '20px'
            }} >
                <h4>Home</h4>
                <h4>About</h4>
                <h4>Course</h4>
                <h4>Blog</h4>
                <h4>FAQ</h4>
                <i style={{
                    position: 'absolute',
                    top: 40,
                    right: 20
                }} ref={refClose} class="fa-solid fa-xmark"></i>
            </div>
        </nav>
    )
}
