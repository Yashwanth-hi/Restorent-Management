import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from "./Pages/Home"
import Order from "./Pages/Order"
import Navbar from "./components/Navbar"
import TableDashboard from "./Pages/TableDashboard"
import Billing from "./Pages/Billing";

import ProtectedRoute from "./ProtectedRoute.jsx";
import WaiterLogin from "./Pages/WaiterLogin";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"element={<WaiterLogin/>}></Route>
        <Route path="/" element={<Home />} />
        <Route path="/tables" element={
          <>
          
            <TableDashboard />
          </>
        } />
        <Route path="/order/:id" element={
          <>
            <Navbar />
            <Order />
          </>
        } />
        <Route path="/billing" element={
          <>
            <Navbar />
            <Billing />
          </>
        } />
        <Route path="/billing/:tableId" element={<Billing/>}/>
        <Route path="/dashboard" element={ <ProtectedRoute>   <Home /> </ProtectedRoute>
  }
    />
      
      </Routes>
    </BrowserRouter>
  )
}

export default App

