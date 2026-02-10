import React from 'react'
import blog1 from '../assets/blogs/blog1.jpg'
import blog2 from '../assets/blogs/blog2.jpg'
import blog3 from '../assets/blogs/blog3.jpg'
import blog4 from '../assets/blogs/blog4.jpg'
import { UpdateFollower } from 'react-mouse-follower'

const BlogData =[ 
    {
        id: 1,
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        link: '#' ,
        img: blog1 ,
    },
    {
        id: 2,
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        link: '#' ,
        img: blog2 ,

    },
    {
        id: 3,
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        link: '#' ,
        img: blog3 ,

    },
    {
        id: 4,
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        link: '#' ,
        img: blog4 ,
    },
]

const Blog = () => {
  return (
    <section className='bg-gray-50'>
        <div className='container py-14'>
            <h1 className='text-4xl font-bold text-center font-poppins pb-8'>Blogs</h1>
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6'>
            {
                BlogData.map((data) => {
                    return (
                        <UpdateFollower mouseOptions={{
                            backgroundColor: "black" ,
                            zIndex: 9999 ,
                            followSpeed: 0.5 ,
                            text: "read" ,
                            textFontSize: "3px" ,
                            scale: 4 ,
                        }}>
                            <div className='flex flex-col gap-6 items-center justify-center p-5 max-w-[300px] mx-auto shadow-lg rounded-md bg-white hover:-translate-y-2 duration-300 '>
                            <img src={data.img} alt="" />
                            <div className='space-y-2'>
                                <h1 className='text-lg font-bold line-clamp-1'>{data.title}</h1>
                                <p className='line-clamp-2'>{data.desc}</p>
                            </div>
                        </div>
                        </UpdateFollower>
                    )
                })
            }
        </div>
    </section>
  )
}

export default Blog