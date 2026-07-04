import About from '@/components/About'
import BackToTop from '@/components/BackToTop'
import Contact from '@/components/Contact'
import CustomCursor from '@/components/CustomCursor'
import Education from '@/components/Education'
import Experience from '@/components/Experience'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import Loader from '@/components/Loader'
import Navbar from '@/components/Navbar'
import Projects from '@/components/Projects'
import ScrollProgress from '@/components/ScrollProgress'
import Skills from '@/components/Skills'
import { ThemeProvider } from '@/hooks/useTheme'

export default function App() {
  return (
    <ThemeProvider>
      <Loader />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </ThemeProvider>
  )
}
