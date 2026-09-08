import Hero from './components/Hero'
import Registration from './components/Registration'
import EventDetails from './components/EventDetails'
import ConversationStarters from './components/ConversationStarters'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="site-shell">
      <main>
        <Hero />
        <Registration />
        <EventDetails />
        <ConversationStarters />
      </main>
      <Footer />
    </div>
  )
}
