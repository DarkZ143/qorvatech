import React from 'react'
import Marquee from './components/Marquee'
import Navbar from './components/Navbar'
import ServicesSection from './components/HeroSection'
import Footer from './components/Footer'
import QuoteForm from './components/QuoteForm'
import FloatingMenu from './components/components/FloatingMenu'
import SideTabs from './components/sidebar'
import HeroTop from './components/HeroTop'

const Home = () => {
  return (
    <div>
      <Marquee />
      <Navbar />
      <HeroTop />
      <FloatingMenu />
      <ServicesSection />
      <QuoteForm />
      <Footer />
      
    </div>
  )
}

export default Home
