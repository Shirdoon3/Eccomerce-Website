import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import CartPage from './pages/Cart.jsx'
import Contect from './pages/Contect.jsx'
import Product from './pages/Product.jsx'
import { store } from './store.js'
import { Provider } from 'react-redux'

const router = createBrowserRouter([
  {
    path:'/',
    element:<App />,
    children:[
    {
        path: '/',
        element: <Home />,
      },
      {
        path: '/about',
        element: <About />,
      },
      {
        path: '/cart',
        element: <CartPage />,
      },
      {
        path: '/contect',
        element: <Contect />,
      },
      {
        path: '/product',
        element: <Product />,
      },
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider> 
  </StrictMode>,
)
