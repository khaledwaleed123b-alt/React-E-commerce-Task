
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import About from './components/About'
import Blog from './components/Blog'
import Shop from './components/Shop'
import Contact from './components/Contact'
import Product from './components/Product'
import Cart from './components/Cart'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider, Outlet } from 'react-router-dom'

import Home from './components/Home/Home'
const Layout = () => {
  return (
    <>
    <Navbar />
    <Outlet />
    <Footer />
    </>
  )
}







function App() {

const router = createBrowserRouter(
  createRoutesFromElements(
    
    <Route>

    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/product" element={<Product />} />
      <Route path="/cart" element={<Cart />} />
    </Route>
</Route>
  )
)



  return (
    <>
    <RouterProvider router={router}/>
    </>
  )
}

export default App
