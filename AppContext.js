import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {

  const [role, setRole] = useState("Viewer");
  const [transactions, setTransactions] = useState([
    { id: 1, date: "2026-04-01", amount: 5000, category: "Food", type: "expense" },
    { id: 2, date: "2026-04-02", amount: 20000, category: "Salary", type: "income" },
    { id: 3, date: "2026-04-03", amount: 3000, category: "Shopping", type: "expense" },
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("latest");

  return (
    <AppContext.Provider value={{
      role, setRole,
      transactions, setTransactions,
      search, setSearch,
      filter, setFilter,
      sort, setSort
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);