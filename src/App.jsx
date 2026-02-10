import React from 'react'
import Navbar from './components/Navbar'
import { UpdateFollower } from 'react-mouse-follower'
import Hero from './components/Hero'
import Services from './components/Services'
import Banner from './components/Banner'
import Bannertext from './components/Bannertext'
import Blog from './components/Blog'
import Footer from './components/Footer'

const App = () => {
  return (
    <main className='overflow-x-hidden'>
      <UpdateFollower  mouseOptions={{
        backgroundColor: 'white',
        zIndex: 999,
        followSpeed: 1.5 ,
      }}>
        <Navbar />
        <Hero />
      </UpdateFollower>
      <UpdateFollower  mouseOptions={{
        backgroundColor: 'black' ,
        zIndex: 999,
        followSpeed: 1.5 ,
      }}>
        <Services />
        <Banner />
        <Bannertext />
        <Blog />
        <Footer />
      </UpdateFollower>
    </main>
  )
}

export default App