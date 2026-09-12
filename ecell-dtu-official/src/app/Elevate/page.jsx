'use client'
import React from 'react'
// import { Navbar,Footer } from '@/components/components/index.js';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { About, Explore, Feedback, GetStarted, Hero, Insights, WhatsNew, World } from '../../components/sections';
import Quotes from '../../components/Sponsors';
import App from '../utils/background';
const page = () => {
  return (
      <>
      <App className='-z-10'></App>
      <div className="bg-primary-black overflow-hidden">
          <Navbar />
          <Hero />
          <div className="relative">
              <About />
              <div className="gradient-03 z-0" />
              <Explore />
          </div>
          <div className="relative">
              <GetStarted />
              <div className="gradient-04 z-0" />
              <WhatsNew />
          </div>
          {/* <World /> */}
          
          <div className="relative">
              {/* <Insights /> */}
              <div className="gradient-04 z-0" />
              <Feedback />
          </div>
              <Quotes></Quotes>
          <Footer />
      </div>
      </>
  )
}

export default page