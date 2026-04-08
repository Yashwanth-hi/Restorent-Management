import { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export function AppProvider({ children }) {
  const [selectedTable, setSelectedTable] = useState(null)
  const [tableOrders, setTableOrders] = useState({})

  const getCartForTable = (tableId) => {
    return tableOrders[tableId] || []
  }

  const updateCartForTable = (tableId, cart) => {
    setTableOrders(prev => ({
      ...prev,
      [tableId]: cart
    }))
  }

  return (
    <AppContext.Provider value={{
      selectedTable,
      setSelectedTable,
      tableOrders,
      getCartForTable,
      updateCartForTable
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}