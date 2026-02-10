import React from 'react'
import obj1 from '../assets/icons/obj1.png'
import obj2 from '../assets/icons/obj2.png'
import obj3 from '../assets/icons/obj3.png' 
import { title } from 'framer-motion/client'
import { UpdateFollower } from 'react-mouse-follower'
  
const serviceData = [
    {
        id: 1, 
        title: "Security"  ,
        icon: obj1 ,
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        delay: 0.5 ,
    },
    {
        id: 2,
        title: "Gurantee" ,
        icon: obj2 ,
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        delay: 0.7 ,
    },
    {
        id: 3,
        title: "Affordability" ,
        icon: obj3 ,
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        delay: 1.1 ,
    },
];

const Services = () => {
  return (
    <>
    <section className='bg-gray-100 py-8 font-poppins'>
        <div className='container py-14'>
            <h1 className='text-3xl font-bold pb-10 text-center'>Services</h1>
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 md:grid-cols-3'>
            {
                serviceData.map((data) => (
                    <UpdateFollower mouseOptions={{
                        backgroundColor: "white" , 
                        zIndex: 9999 ,
                        followSpeed: 0.5 ,
                        scale: 5 ,
                        rotate: 720 ,
                        mixBlendMode: "darken" ,
                        backgroundElement: (
                            <div>
                                <img src={data.icon} alt="" />
                            </div>
                        )
                    }}>
                         <div className='flex flex-col items-center justify-center p-5 max-w-[300px] mx-auto shadow-lg rounded-xl bg-white ' key={data.id}>
                        <img className='mb-4 w-[100px]' src={data.icon} alt="" />
                    </div>
                    <div className='text-center space-y-2'>
                        <h1 className='text-2xl font-bold'>{data.title}</h1>
                        <p className='text-center text-sm text-black/75'>{data.desc}</p>
                    </div>
                    </UpdateFollower> 
                ))
            }
        </div>
    </section>
    </>
  )
}

export default Services