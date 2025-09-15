import {createBrowserRouter,RouterProvider} from 'react-router'
import RootLayout from './components/RootLayout'
import Home from './components/Home'
import CreateProduct from './components/CreateProduct'
import ProductDetails from './components/ProductDetails'
import Products from './components/Products'

const routerObj=createBrowserRouter([
  {
    path:"/",
    element:<RootLayout/>,
    children:[
      {
        path:"",
        element:<Home/> 
      },
      {
        path:"product",
        element:<CreateProduct/>
      },
      {
        path:"products",
        element:<Products/>
      },
      {
        path:"product/id",
        element:<ProductDetails/>
      }
    ]
  }

])

function App() {
  return (
    <div>
       <RouterProvider router={routerObj}/>
    </div>
  )
}

export default App