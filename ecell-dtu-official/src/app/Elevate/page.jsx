'use client'
import React from 'react'
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { About, Explore, Feedback, GetStarted, Hero, WhatsNew } from '../../components/sections';
import Quotes from '../../components/Sponsors';
import App from '../utils/background';

const page = () => {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <App className="-z-10" />
      <Navbar />
      <main className="flex-1 pt-24 sm:pt-28">
        <Hero />
        <div className="relative">
          <About />
          <Explore />
        </div>
        <div className="relative">
          <GetStarted />
          <WhatsNew />
        </div>
        <div className="relative">
          <Feedback />
        </div>
        <Quotes />
      </main>
      <Footer />
    </div>
  )
}

export default page
