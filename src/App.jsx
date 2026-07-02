import Header from './components/Header'
import Landing from './components/Landing'
import Welcome from './components/Welcome'
import PopularMenu from './components/PopularMenu'
import Chefs from './components/Chefs'
import Reservation from './components/Reservation'
import Testimonials from './components/Testimonials'
import OpenHours from './components/OpenHours'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Landing />
        <Welcome />
        <PopularMenu/>
        <Reservation/>
        <Chefs/>
        <Testimonials/>
        <OpenHours/>
        <Footer/>
     </main>
     </div>
  )
}
