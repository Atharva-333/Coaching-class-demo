import { useTheme } from './useTheme'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Programs from './components/Programs'
import HowItWorks from './components/HowItWorks'
import Schedule from './components/Schedule'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const { theme, toggle } = useTheme()

  return (
    <div className="min-h-screen bg-surface text-ink font-sans">
      <Navbar theme={theme} onToggle={toggle} />
      <main>
        <Hero />
        <Programs />
        <HowItWorks />
        <Schedule />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
