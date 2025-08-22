import Home from "../component/Home"
import Product from "../component/Product"
import AddProduct from "../component/AddProduct"
 import { Routes, Route } from "react-router-dom"

                      

function AllRoutes () {
  return (
<>
   <Routes>
   
       <Route path='/home' element={<Home/>}></Route>
      <Route path="/product" element={<Product/>}></Route>
        <Route path="/addproduct" element={<AddProduct/>}></Route>
          
   </Routes>
</>
  )
}

export default AllRoutes