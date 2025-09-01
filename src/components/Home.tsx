import Hero from "./Hero"
import Navbar from "./NavBar"


const Home = () => {
  return (
    <main className="px-20 min-h-screen max-w-7xl overflow-x-hidden">
        <Navbar/>
        <Hero/>
    </main>
  )
}

export default Home