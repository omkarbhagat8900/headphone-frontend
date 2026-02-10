import React from 'react'
import { FaTelegram } from 'react-icons/fa'
import { FaFacebook, FaGoogle, FaInstagram, FaMapLocation, FaPhone } from 'react-icons/fa6'
import cards from '../assets/credit-cards.webp'
import { motion  } from 'framer-motion'

const Footer = () => {
  return (
    <footer className='bg-primary pt-12 pb-8 text-white'>
        <div className="container">
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8'> 
            {/* ---- company details section ----- */}
            <motion.div initial={{ opacity: 0 , y :100}} whileInView={{ opacity: 1 , y:0}} transition={{ delay: 0.2 ,duration: 0.6}}className='space-y-4'>
                <h1 className='text-3xl font-bold uppercase'>Playing</h1>
                <p className='text-sm max-w-[300px]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam alias sint dicta in quisquam atque, fugiat molestiae cupiditate quam recusandae corporis placeat.</p>
                <div>
                    <p className='flex items-center gap-2 '><FaPhone /> 123-456-7890</p>
                    <p className='flex items-center gap-2 mt-2 '>{" "} <FaMapLocation /> 123 Main St, Anytown, USA</p>
                </div>
            </motion.div>  

            {/* ----- footer links ----- */}
            <motion.div  initial={{ opacity: 0 , y :100}} whileInView={{ opacity: 1 , y:0}} transition={{ delay: 0.4 ,duration: 0.6}} className='space-y-6'>
                <h1 className='text-3xl font-semibold'>
                    Quick Links
                </h1>
                <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
                    <div>
                        <ul className='space-y-2'>
                            <li>Home</li>
                            <li>About</li>
                            <li>Services</li>
                            <li>Contact</li>
                        </ul>
                    </div>
                    <div>
                        <ul className='space-y-2'>
                            <li>Home</li>
                            <li>About</li>
                            <li>Services</li>
                            <li>Contact</li>
                        </ul>
                    </div> 
                </div>
            </motion.div>
            
            {/* ---- social media links ----- */}
            <motion.div  initial={{ opacity: 0 , y :100}} whileInView={{ opacity: 1 , y:0}} transition={{ delay: 0.6,duration: 0.6}} className='space-y-6'>
                <h1 className='text-3xl font-bold'>Follow Us</h1>
                <div className='flex items-center gap-3'>
                    <FaFacebook className='text-3xl hover:scale-105 duration-300' />
                    <FaInstagram className='text-3xl hover:scale-105 duration-300' />
                    <FaTelegram className='text-3xl hover:scale-105 duration-300' />
                    <FaGoogle className='text-3xl hover:scale-105 duration-300' />
                </div>
                <div className='space-y-2'>
                    <p>Payment methods:</p>
                    <img src={cards} alt="" className='w-[80%]' />
                </div>
            </motion.div>

            {/* ---- copyright section ----- */}
            <p className='text-white text-center mt-8 border-t-2 pt-8 '>copyright © 2023 Playing. All rights reserved.</p>

            </div>
        </div>
    </footer>
  )
}

export default Footer