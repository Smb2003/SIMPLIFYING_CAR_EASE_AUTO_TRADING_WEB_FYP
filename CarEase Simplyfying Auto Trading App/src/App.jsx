import { BrowserRouter, Route, Routes } from 'react-router-dom'
import UserLayout from './components/layout/UserLayout'
import LandingPage from './pages/LandingPage'
import SlidingAnimationPage from './pages/SlidingAnimationPage'
import { LogIn } from 'lucide-react'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import ProtectedRoutes from './components/config/ProtectedRoutes'
import CarDashboard from './components/common/CarDashboard'
import CarDetailPage from './components/common/CarDetailPage'
import Dashboard from './components/seller/dashboard'
import DisplayData from './components/seller/displayData'
import MyListings from './components/seller/ListingCars'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/Login' element={<Login/>}/>
          <Route path='/SignUp' element={<SignUp/>}/>
          <Route path='/dashboard/:id' element={<Dashboard/>}>
            <Route index element={<DisplayData/>}/>
            <Route path='listing' element={<MyListings/>}/>
            <Route path='messages' element={<SignUp/>}/>
            <Route path='profile-settings' element={<SignUp/>}/>
            <Route path='sales-analytics' element={<SignUp/>}/>
            <Route path='payment-history' element={<SignUp/>}/>
          </Route>

          
          <Route element={<ProtectedRoutes/>}>
            <Route element={<UserLayout/>}>
              <Route path="/" element={<LandingPage/>}/>
              <Route path='/dashboard' element={<CarDashboard/>}/>
              <Route path='/carDetails/:_id' element={<CarDetailPage/>}/>
            </Route>
          
          </Route>

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
