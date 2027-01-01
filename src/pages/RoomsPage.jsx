import Navbar from '../components/Navbar'
import Rooms from '../components/Rooms'
import Footer from '../components/Footer'

export default function RoomsPage() {
  return (
    <>
      <Navbar />
      <main>
        <header className="page-header">
          <span className="eyebrow">Stay With Us</span>
          <h1>Relax.<br />Rejuvenate.Remember</h1>
        </header>
        <Rooms showHeader={false} />
      </main>
      <Footer />
    </>
  )
}
