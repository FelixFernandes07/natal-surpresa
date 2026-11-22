
import Snow from './components/Snow'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import Features from './components/Features'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-linear-to-br from-green-950 via-green-900 to-red-950 font-sans">
      <Snow />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <HowItWorks />
        <Features />
        <Footer />
      </div>
    </div>
  )
}
