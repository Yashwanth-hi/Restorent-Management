import { Link } from 'react-router-dom'
import{useParams}from 'react-router-dom'

function Navbar() {
  const { id } = useParams();
  const tableId = id  ;// ✅ Get table ID from URL

  return (
    <nav style={{
      backgroundColor: '#1a1a1a',
      padding: '15px 30px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <h2 style={{ color: '#f5a623', margin: 0 }}>
        🍽️ Restaurant
      </h2>
      <div style={{ display: 'flex', gap: '20px' }}>
        <Link to="/tables" style={{ color: 'white', textDecoration: 'none' }}>
          Tables
        </Link>
        <Link to="/order" style={{ color: 'white', textDecoration: 'none' }}>
          Order
        </Link>
       <Link
  to={tableId ? `/billing/${tableId}` : "/tables"}  // fallback safety
  style={{ color: 'white', textDecoration: 'none' }}
>
  Billing
</Link>
      </div>
    </nav>
  )
}

export default Navbar