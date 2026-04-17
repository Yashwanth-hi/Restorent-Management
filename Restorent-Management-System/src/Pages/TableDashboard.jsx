import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useApp } from '../context/GlobalState'

function TableDashboard() {
  const navigate = useNavigate()
  const location = useLocation()

  const { setSelectedTable } = useApp()
  const [tables, setTables] = useState([])

  const fetchTables = () => {
    fetch('http://localhost:8000/api/tables/')
      .then(res => res.json())
      .then(data => setTables(data))
  }

  // Initial + polling
  useEffect(() => {
    fetchTables()

    const interval = setInterval(fetchTables, 3000)
    return () => clearInterval(interval)
  }, [])

  // ✅ INSTANT REFRESH AFTER BILLING
  useEffect(() => {
    if (location.state?.refresh) {
      fetchTables()
    }
  }, [location.state])

  const getColor = (status) => {
    if (status === 'Available') return 'orange'
    if (status === 'Occupied') return 'red'
    return 'green'
  }

  const handleClick = async (table) => {
    try{
      setSelectedTable(table)

      navigate(`/order/${table.id}`)
    }
    catch(err){
      console.error(err)
    }
  }

  return (
    <div style={{ padding: '30px' }}>
      <h1>Table Dashboard</h1>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        {tables.map(table => (
          <div key={table.id}
            onClick={() => handleClick(table)}
            style={{
              width: '150px',
              height: '150px',
              backgroundColor: getColor(table.status),
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '10px',
              cursor: 'pointer',
              color: 'white',
              fontSize: '18px'
            }}>
            <p>Table {table.table_no}</p>
            <p>{table.status}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TableDashboard