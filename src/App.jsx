import './App.css'
import { BreedSection } from './components/Breed'
import { Header, Home } from './components/Home'
import { Footer, ShopEssentials } from './components/ShopEssestial'
function App() {

  return (
    <>
      <Header />
      <Home />
      <BreedSection />
      <ShopEssentials />
      <Footer />
    </>
  )
}

export default App
