import React from 'react'
import headphone4 from '../assets/headphone4.png'
import { easeInOut, motion } from 'framer-motion'
import { UpdateFollower } from 'react-mouse-follower'

const Banner = () => {
  return (
    <>
    <section>
        <div className="container py-14 grid grid-cols-1 md:grid-cols-2 space-y-6 md:space-y-0 gap-12">
            {/* ---- Banner Image ------ */}
            <div>
                <motion.img initial={{ opacity: 0 , x:-100 , rotate: -180}} animate={{ opacity: 1 , x:0 , rotate: 0}} transition={{ delay: 0.2 , duration: 0.8 , ease: easeInOut}}   src={headphone4} className='w-[300px] md:w-[400px]' alt="" />
            </div>

            {/* ----- Banner content ------- */}
            <div className='flex flex-col justify-center'>
                <div className='text-center md:text-left space-y-4 lg:max-w-[450px]'>
                    <h1 className='text-3xl lg:text-4xl font-semibold font-poppins'>The Latest Headphone With The Latest Technology.</h1>
                    <p className=''>Lorem ipsum dolor sit amet, consectetur adipiscing elit. lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                    <UpdateFollower mouseOptions={{
                        backgroundColor: "white",
                        zIndex: 9999,
                        followSpeed: 0.5,
                        scale: 5,
                        mixBlendMode: "difference",
                    }}>
                        <button className='border-2 border-[#e33343] text-[#e33343] px-6 py-2 rounded-md hover:bg-[#e33343] hover:text-white transition-all'>Shop Now</button>
                    </UpdateFollower>
                </div>
            </div>
        </div>
    </section>
    </>
  )
}

export default Banner