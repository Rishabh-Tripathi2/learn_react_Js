import { useGSAP } from '@gsap/react';
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all';
import React from 'react'

function Gallary1() {

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);
        const cards = gsap.utils.toArray('.cr');
        cards.forEach((card) => {
            gsap.to(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "10px 130px",
                    end:'bottom 210px',
                    scrub: true

                },
                scale: .7,
                rotate: 10,
                opacity: 0,
                duration: 2

            })

        })

    })
    return (
        // <div style={{
        //         display:'flex',
        //         justifyContent:'center',
        //         alignContent:'center',
        //         alignItems:'center'
        // }} >
        //     {/* <div  style={{
        //         width: '100vw',

        //     }}>
        //         <h1 style={{
        //             fontFamily: 'serif',
        //             fontSize: '1.8rem',
        //             textTransform: 'uppercase',
        //             color: 'darkblue'
        //         }}>
        //             Gallary Scrolling Basic one
        //         </h1>
        //         <hr />
        //         <h4 style={{
        //             fontFamily: 'monospace',
        //             color: 'WindowText',
        //         }}>
        //             Some Project on Gsap use in Web3 Animation with use mern frontend developer
        //         </h4>
        //     </div> */}


        //     {/* <div ref={ref} id='cards' style={{
        //         display: 'flex',
        //         flexDirection:'column',



        //     }}>

        //         <div className='cr' style={{
        //             width: '300px',

        //         }}>
        //             <img style={{
        //                 width: '200px',
        //                 height: '300px',
        //                 border: '.5px solid gray',
        //                 borderRadius: '15px 10px',
        //                 padding: '10px'
        //             }} src="a2.png" alt="" />
        //             <h3>Monsof one valuble</h3>
        //             <p style={{
        //                 fontFamily: 'monospace',
        //                 fontStyle: 'italic'
        //             }}>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolor, </p>
        //         </div>
        //         <div className='cr' style={{
        //             width: '300px',

        //         }}>
        //             <img style={{
        //                 width: '200px',
        //                 height: '300px',
        //                 border: '.5px solid gray',
        //                 borderRadius: '15px 10px',
        //                 padding: '10px'
        //             }} src="a3.png" alt="" />
        //             <h3>Monsof one valuble</h3>
        //             <p style={{
        //                 fontFamily: 'monospace',
        //                 fontStyle: 'italic'
        //             }}>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolor, </p>
        //         </div>
        //         <div className='cr' style={{
        //             width: '300px',

        //         }}>
        //             <img style={{
        //                 width: '200px',
        //                 height: '300px',
        //                 border: '.5px solid gray',
        //                 borderRadius: '15px 10px',
        //                 padding: '10px'
        //             }} src="a4.png" alt="" />
        //             <h3>Monsof one valuble</h3>
        //             <p style={{
        //                 fontFamily: 'monospace',
        //                 fontStyle: 'italic'
        //             }}>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolor, </p>
        //         </div>
        //         <div className='cr' style={{
        //             width: '300px',

        //         }}>
        //             <img style={{
        //                 width: '200px',
        //                 height: '300px',
        //                 border: '.5px solid gray',
        //                 borderRadius: '15px 10px',
        //                 padding: '10px'
        //             }} src="a1.png" alt="" />
        //             <h3>Monsof one valuble</h3>
        //             <p style={{
        //                 fontFamily: 'monospace',
        //                 fontStyle: 'italic'
        //             }}>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolor, </p>
        //         </div>
        //     </div> */}


        //     {/* <div>
        //         <p style={{
        //             fontFamily:'monospace',
        //             textAlign:'justify',
        //             fontStyle:'italic',
        //             padding:'10px 30px'
        //         }}>
        //             Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente ducimus est ipsum nemo nobis. Magni, non aliquam nemo laboriosam exercitationem autem vitae totam ratione? Sapiente molestias vero quaerat corporis voluptate nobis fugiat voluptatum, ducimus quia, delectus, soluta nam beatae maxime ad harum amet maiores doloremque tenetur est at? Nemo distinctio fugiat ducimus reiciendis quo sit dolore! Sed, commodi fuga nesciunt deleniti dignissimos illum doloribus odit similique? Quibusdam non reiciendis voluptatum sint eos sapiente repudiandae, voluptatem commodi amet culpa totam animi? Quasi quisquam sit sed voluptatum ex voluptatibus, facilis dolorum ipsa, doloribus pariatur ratione cum cupiditate sunt quas molestias magni vel.
        //         </p>
        //     </div> */}
        // </div>


        <>
            <div style={{
                width: '100vw',

            }}>
                <h1 style={{
                    fontFamily: 'serif',
                    fontSize: '1.8rem',
                    textTransform: 'uppercase',
                    color: 'darkblue'
                }}>
                    Gallary Scrolling Basic one
                </h1>
                <hr />
                <h4 style={{
                    fontFamily: 'monospace',
                    color: 'WindowText',
                }}>
                    Some Project on Gsap use in Web3 Animation with use mern frontend developer
                </h4>
            </div>
            <div className='cards'
                style={{

                    margin: '10px 0 0 0',
                    padding: '0%',
                    width: '100vw',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',


                }}
            >
                <img className='cr' style={{
                    margin: '10px',
                    width: '200px',
                    height: '300px',
                    border: '.5px solid gray',
                    borderRadius: '15px 10px',
                    padding: '10px',
                    position: 'sticky',
                    top: '50px'

                }} src="a5.png" alt="" />
                <img className='cr' style={{
                    margin: '10px',
                    width: '200px',
                    height: '300px',
                    border: '.5px solid gray',
                    borderRadius: '15px 10px',
                    padding: '10px',
                    position: 'sticky',
                    top: '120px'

                }} src="a4.png" alt="" />
                <img className='cr' style={{
                    margin: '10px',
                    width: '200px',
                    height: '300px',
                    border: '.5px solid gray',
                    borderRadius: '15px 10px',
                    padding: '10px',
                    position: 'sticky',
                    top: '120px'

                }} src="a3.png" alt="" />
                <img className='cr' style={{
                    margin: '10px',
                    width: '200px',
                    height: '300px',
                    border: '.5px solid gray',
                    borderRadius: '15px 10px',
                    padding: '10px',
                    position: 'sticky',
                    top: '120px'

                }} src="a2.png" alt="" />
                
                <img className='cr' style={{
                    margin: '10px',
                    width: '200px',
                    height: '300px',
                    border: '.5px solid gray',
                    borderRadius: '15px 10px',
                    padding: '10px',
                    position: 'sticky',
                    top: '120px'

                }} src="a1.png" alt="" />
            </div>
            <div>
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Quia sequi culpa voluptate officiis, corrupti
                    iure blanditiis tempore incidunt sapiente
                    explicabo? Autem ratione incidunt, delectus
                    voluptate voluptatum nobis tenetur corrupti
                    dolorem cupiditate illum adipisci necessitatibus
                    quatur minima possimus in dolorem,
                </p>
            </div>
        </>
    )
}

export default Gallary1