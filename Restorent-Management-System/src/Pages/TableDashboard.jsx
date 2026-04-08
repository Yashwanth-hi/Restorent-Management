
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/GlobalState';
import { useEffect, useState } from 'react';
import axios from 'axios';

function TableDashboard() {
  const navigate = useNavigate();
  const { setSelectedTable } = useApp();
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:8000/api/tables/')
      .then(res => {
        setTables(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to fetch tables');
        setLoading(false);
      });
  }, []);

  const getColor = (status) => {
    if (!status) return 'gray';
    const s = status.toLowerCase();
    if (s === 'available') return 'green';
    if (s === 'occupied') return 'red';
    if (s === 'reserved') return 'orange';
    return 'gray';
  };

  const handleClick = (table) => {
    setSelectedTable(table);
    navigate(`/order/${table.id}`);
  };

  return (
    <div style={{ padding: '30px' }}>
      <h1>Table Dashboard</h1>
      {loading && <p>Loading tables...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        {tables.map(table => (
          <div key={table.id || table.table_no}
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
            <p>Table {table.table_no || table.id}</p>
            <p>{table.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TableDashboard