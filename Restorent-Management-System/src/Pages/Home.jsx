import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()

  return (
    <div style={{
      height: '100vh',
      backgroundColor: '#f0e6e6',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '30px'
    }}>

      <img
        src="/logo.png"
        alt="logo"
        style={{
          width: '300px',
          height: '300px',
          borderRadius: '50%'
        }}
      />

      <h1 style={{
        color: '#4d2918',
        fontSize: '60px',
        fontWeight: 'bold',
        textAlign: 'center'
      }}>
        🍽️ Suffron Court
      </h1>

      <p style={{
        color: 'black',
        fontSize: '20px',
        textAlign: 'center'
      }}>
        Welcome! Manage your tables and orders
      </p>

      <button
        onClick={() => navigate('/tables')}
        style={{
          padding: '15px 40px',
          fontSize: '18px',
          backgroundColor: '#f5a623',
          border: 'none',
          borderRadius: '10px',
          cursor: 'pointer',
          fontWeight: 'bold',
          color: 'white'
        }}>
        Enter Dashboard →
      </button>

    </div>
  )
}

export default Home