
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Navbar from './component/Navbar'
import Home from './component/Home'
import Paste from './component/Paste'
import ViewPaste from './component/ViewPaste'

const router = createBrowserRouter(
  [
    {
      path :"/",
      element:
      <div>
        <Navbar/>
        <Home/>
      </div>
    },
    {
      path :"/paste",
      element:
      <div>
        <Navbar/>
        <Paste/>
      </div>
    },
    {
      path :"/paste/:id",
      element:
      <div>
        <Navbar/>
        <ViewPaste/>
      </div>
    },

  ]
)
function App() {

  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App
