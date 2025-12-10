import {BrowserRouter as Router, Routes, Route  } from 'react-router-dom'
import Welcome from './screens/Welcome'
import Stories from './screens/Stories'
import Journey from './screens/Journey'
import Gallery from './screens/Gallery'
import Findus from './screens/Findus'
import Signup from './screens/authentication/Signup'
import Login from './screens/authentication/Login'
import Navigation from './layouts/Navigation'
import { ToastContainer } from 'react-toastify'
import ActivateAccount from './screens/authentication/ActivateAccount'
import Dashboard from './screens/dashboard/Dashboard'
import {AddFoodForm, UpdateFoodForm, }  from './screens/dashboard/ManageFood'
import ForgetPassword from './screens/authentication/ForgetPassword'
import Single from './screens/Single'
import AuthProvider from './context/auth'
import UploadImage from './screens/dashboard/UploadImage'

// ✅ CART & CHECKOUT SCREENS
import CartScreen from './screens/CartScreens'
import CheckoutScreen from './screens/CheckoutScreen'             
import CancelScreen from './screens/CancelScreen'
import OrderConfirmation from './screens/OrderConfirmation'





// ToastContainer
function App() {
//npx tailwind init -p for tailwind configuration 
/* layout components*/

  return (
    <AuthProvider>
    <div className="pt-[100px]">
      <Router>
        <ToastContainer/>
        <Navigation/>
         <Routes>
                 {/* Main Pages */}
          <Route path="/" element={<Welcome/>}/>
          <Route path="/food/:id" element={<Single/>}/>
          <Route path="/stories" element={<Stories/>}/>
          <Route path="/journey" element={<Journey/>}/>
          <Route path="/gallery" element={<Gallery/>}/>
          <Route path="/findus" element={<Findus/>}/>
                {/* Authentication */}
          <Route path="/signup" element={<Signup/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/auth/:token" element={<ActivateAccount/>}/>  
          <Route path="/forget-password" element={<ForgetPassword/>}/> 
                  {/* Dashboard */}
          <Route path="/dashboard" element={<Dashboard/>}/>
          <Route path="/dashboard/addFood" element={<AddFoodForm/>}/>
          <Route path="/product-upload" element={<UploadImage/>}/> 
          <Route path="/update/:id" element={<UpdateFoodForm/>} /> 

                  {/* ✅ CART & CHECKOUT FLOW */}
          <Route path="/cart" element={<CartScreen />} />
          <Route path='/checkout' element={<CheckoutScreen />} />
          <Route path='/cancel' element={<CancelScreen />} />
          <Route path='/order-confirmation' element={<OrderConfirmation />} />

         </Routes>
      </Router>
    </div>
    </AuthProvider>
  )
}

export default App









