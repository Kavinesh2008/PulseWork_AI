import './App.css'
import Home from './components/Home'
import Products from './components/Products'
import Recipes from './components/Recipes'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Gallery from './components/Gallery'
import Reg from './components/Reg'
import Login from './components/Login'
import Photos from './components/Photos'
import Card from './components/Card'
import Header1 from './components/Header1'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/register' element={<Reg/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/recipes' element={<Recipes/>}/>
          <Route path='/products' element={<Products/>}/>
          <Route path='/gallery' element={<Gallery/>}/>
          <Route path='/photos' element={<Photos/>}/>
          <Route path='/users' element={<Card/>}/>
          <Route path='/head' element={<Header1/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}
export default App
