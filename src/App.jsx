import './App.css'
import {Route,Routes} from 'react-router-dom'
import Landing from './Pages/Landing'
import Details from './Pages/Details'
import Wishlist from './Pages/Wishlist'
import Cart from './Pages/Cart'

import Header from './components/Header'
import Footer from './components/Footer'

function App() {

  return (
    <>
      <Header/>
      <Routes>
        <Route path='' element={<Landing/>}/>
        <Route path='details/:id' element={<Details/>}/>
        <Route path='wishlist' element={<Wishlist/>}/>
        <Route path='cart' element={<Cart/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
