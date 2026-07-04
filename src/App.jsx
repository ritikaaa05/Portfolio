import './App.css'
import Navbar from "./components/Navbar"
import Hero from './components/Hero'
import About from './components/About'
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Certificates from "./components/Certificates";
import Testimonials from "./components/Testimonials";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
function App() {
  

  return (
    <>
      <Navbar></Navbar>
      <Hero></Hero>
      <About></About>
      <Projects></Projects>
      <Skills></Skills>
      <Experience></Experience>
      <Certificates></Certificates>
      <Testimonials></Testimonials>
      <Services></Services>
      <Contact></Contact>
      <Footer></Footer>
    </>
  )
}

export default App
