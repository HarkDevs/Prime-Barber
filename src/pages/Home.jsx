import { useState, useCallback } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Services from '../components/Services'
import Pricing from '../components/Pricing'
import About from '../components/About'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import OrderModal from '../components/OrderModal'

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false)
  const [preset, setPreset] = useState(null)

  const openOrder = useCallback((data = null) => {
    setPreset(data)
    setModalOpen(true)
  }, [])

  const closeOrder = useCallback(() => {
    setModalOpen(false)
    setTimeout(() => setPreset(null), 300)
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero onOrder={() => openOrder()} />
        <Services />
        <Pricing onOrder={openOrder} />
        <About />
        <Contact />
      </main>
      <Footer />
      <OrderModal open={modalOpen} onClose={closeOrder} preset={preset} />
    </>
  )
}