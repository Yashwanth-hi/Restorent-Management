import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from "./Pages/Home"
import Order from "./Pages/Order"
import Navbar from "./components/Navbar"
import TableDashboard from "./Pages/TableDashboard"
import Billing from "./Pages/Billing";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tables" element={
          <>
            <Navbar />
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
      
      </Routes>
    </BrowserRouter>
  )
}

export default App

