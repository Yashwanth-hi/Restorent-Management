import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {

const [selectedTable, setSelectedTable] = useState(null);

const [tableOrders, setTableOrders] = useState({});


const [tableOrderIds, setTableOrderIds] = useState({});


const getCartForTable = (tableId) => {
return tableOrders[tableId] || [];
};

const updateCartForTable = (tableId, cart) => {
setTableOrders(prev => ({
...prev,
[tableId]: cart
}));
};


const setOrderForTable = (tableId, orderId) => {
setTableOrderIds(prev => ({
...prev,
[tableId]: orderId
}));
};


const getOrderForTable = (tableId) => {
return tableOrderIds[tableId] || null;
};

return (
<AppContext.Provider value={{
selectedTable,
setSelectedTable,

  tableOrders,
  getCartForTable,
  updateCartForTable,

  tableOrderIds,
  setOrderForTable,
  getOrderForTable
}}>
  {children}
</AppContext.Provider>

);
}

export function useApp() {
return useContext(AppContext);
}