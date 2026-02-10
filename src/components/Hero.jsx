import React, { useState } from 'react'
import headphone from '../assets/headphone.png'
import headphone2 from '../assets/headphone2.png'
import headphone3 from '../assets/headphone3.png'
import { FaWhatsapp } from 'react-icons/fa6'
import { UpdateFollower } from 'react-mouse-follower'
import { AnimatePresence, easeInOut, motion } from 'framer-motion'

const fadeUp = (delay) =>{
    return {
        hidden:{
            opacity: 0,
            y: 100,
            scale: 0.5 ,
        },
        show :{
            opacity: 1,
            y: 0,
            scale: 1,
            transition:{
                duration: 0.5,
                delay: delay ,
                ease: easeInOut , 
            },
        },
        exit: {
            opacity: 0,
            y: 50,
            scale: 0.5 ,
            transition:{
                duration: 0.2,
                ease: easeInOut ,
            },
        },
    };
};

const HeadPhoneData = [
    {
        id: 1,
        image: headphone, 
        title: 'Headphones Wireless',
        subtitle: 'lorem ipsum dolor sit amet, consectetur adipiscing elit. lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        price: '$100.00',
        model: "Model Brown" ,
        bgColor: "#8b5958",
    },
    {
        id: 2,
        image: headphone2,
        title: 'Headphones Wireless',
        subtitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        price: '$100.00',
        model: "Lime Green",
        bgColor: "#638153",
    },
    {
        id: 3,
        image: headphone3,
        title: 'Headphones Wireless',
        subtitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        price: '$100.00',
        model: "Ocean Blue",
        bgColor: "#5d818c",
    },
]

const Hero = () => {

const [ activeData , setActiveData ] = React.useState( HeadPhoneData[0]); 

const handleActiveData = (data) => {
    setActiveData(data); 
}

  return (
    <>
    <section className=' text-white bg-[#151616] font-varela '>
        <div className="container grid grid-cols-1 md:grid-cols-2 min-h-[700px] ">
            {/* ----- Brand Info ----- */}
            <div className='flex flex-col justify-center py-14 md:py-0 xl:max-w-[500px]'>
                <div className='space-y-5 text-center md:text-left'>
                    {/* --- headphone title ------ */}
                    <AnimatePresence  mode='wait'>
                        <UpdateFollower mouseOptions={{
                            backgroundColor: "white" ,
                            zIndex: 9999 , 
                            followSpeed: 0.5, 
                            mixBlendMode: "difference", 
                            rotate: -720 ,
                            scale: 10 , 
                        }}>
                            <motion.h1 key={activeData.id} variants={fadeUp(0.2)} initial='hidden' animate='show' exit='exit' className='text-3xl lg:text-5xl font-bold text-varela'>{activeData.title}</motion.h1>
                        </UpdateFollower>
                    </AnimatePresence>

                    {/* --- headphone subtitle ------ */}
                    <AnimatePresence mode='wait'>
                        <motion.p key={activeData.id} variants={fadeUp(0.2)} initial='hidden' animate='show' exit='exit'  className='text-sm leading-loose text-white/80'>{activeData.subtitle}</motion.p>
                    </AnimatePresence>
                    
                    {/* --- headphone price ------ */}
                    <AnimatePresence mode='wait'>
                        <UpdateFollower mouseOptions={{
                            backgroundColor: activeData.bgColor ,
                            zIndex: 9999 , 
                            followSpeed: 0.5,  
                            rotate: -720 ,
                            scale: 6 , 
                            backgroundElement: (
                                <div>
                                    <img src={activeData.image} alt="" />
                                </div>
                            ),
                        }} >
                            <motion.button key={activeData.id} variants={fadeUp(0.2)} initial='hidden' animate='show' exit='exit' style={{
                            backgroundColor: activeData.bgColor
                            }} className='px-4 py-2 inline-block font-normal rounded-sm'>Buy and Listen</motion.button>
                        </UpdateFollower>
                    </AnimatePresence>
                    

                    {/* headphone list seperator */}
                    <div className='flex items-center justify-center  md:justify-start gap-4 !mt-24'>
                        <div className='w-20 h-[1px] bg-white '></div>
                        <p className='uppercase text-sm'>Top Headphones For You</p>
                        <div  className='w-20 h-[1px] bg-white '></div>
                    </div>
                    
                    <UpdateFollower mouseOptions={{
                        backgroundColor: activeData.bgColor,
                        zIndex: 9999,
                        followSpeed: 0.5 ,
                        scale: 5 ,
                        text: "view details" , 
                        textFontSize: "3px" ,
                    }}>
                            <div className='grid grid-cols-3 gap-10 '>
                        {
                            HeadPhoneData.map((item) => {
                                return (
                                    <div key={item.id} onClick={() => handleActiveData(item)} className='grid grid-cols-2 place-items-center cursor-pointer'>
                                        <div>
                                             <img className='w-[200px]' src={item.image} alt="" />
                                        </div>
                                        <div className='space-y-2'>
                                            <p className='text-base font-bold'>{item.price}</p>
                                            <p className='text-xs font-normal text-nowrap'>{item.model}</p>
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>
                    </UpdateFollower>
                    
                </div>
            </div>

            {/* ----- Hero Image ----- */}
            <div className='flex flex-col items-center justify-end'>
                <AnimatePresence mode='wait'>
                    <motion.img key={activeData.id} initial={{ opacity:0, scale:0.9, y: 100 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.4 , delay: 0.2 , ease: easeInOut }} exit={{ opacity: 0, scale: 0.9, y: 100 , transition: { duration: 0.2}, }} src={activeData.image} className='w-[300px] md:w-[400px] xl:w-[550px]' alt="" />
                </AnimatePresence>
            </div>

            {/* ------ Whatsapp icon ------ */}
            <div className='text-3xl text-white fixed bottom-10 right-10 hover:rotate-[360deg] duration-500 z-[99999] mix-blend-difference '>
                <a>
                    <FaWhatsapp  />
                </a>
            </div>
        </div>
    </section>
    </>
  )
}

export default Hero