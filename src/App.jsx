import { useState } from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, ResponsiveContainer
} from "recharts";
import { motion } from "framer-motion";

const COLORS = ["#22c55e", "#06b6d4", "#f59e0b"];

const permissions = {
  Viewer: { canAdd: false, canDelete: false },
  Admin: { canAdd: true, canDelete: true },
};

function App() {
  const [dark, setDark] = useState(true);
  const [role, setRole] = useState("Viewer");
  const [view, setView] = useState("line");

  const [transactions, setTransactions] = useState([
    { id: 1, date: "2026-04-01", amount: 5000, category: "Food", type: "expense" },
    { id: 2, date: "2026-04-02", amount: 20000, category: "Salary", type: "income" },
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  // ✅ FIXED THEME
  const theme = dark
    ? { bg: "#020617", card: "#0f172a", text: "#e5e7eb", border: "#1f2937" }
    : { bg: "#f3f4f6", card: "#ffffff", text: "#111827", border: "#e5e7eb" };

  const processedTransactions = transactions
    .filter((t) => {
      const matchesSearch = t.category.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = filter === "all" || t.type === filter;
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const totalIncome = transactions.filter(t => t.type === "income").reduce((a,b)=>a+b.amount,0);
  const totalExpense = transactions.filter(t => t.type === "expense").reduce((a,b)=>a+b.amount,0);

  const handleAdd = () => {
    setTransactions(prev => [{
      id: Date.now(),
      date: new Date().toISOString().split("T")[0],
      amount: 9999,
      category: "New",
      type: "income"
    }, ...prev]);
  };

  const handleDelete = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div style={{
      padding: "20px",
      background: theme.bg,
      minHeight: "100vh",
      color: theme.text,
      fontFamily: "Inter"
    }}>

      {/* NAVBAR */}
      <div style={{
        background: theme.card,
        padding: "15px",
        display: "flex",
        justifyContent: "space-between",
        borderRadius: "10px",
        border: `1px solid ${theme.border}`
      }}>
        <h1 style={{ color: "#57c7ff" }}>Finance Dashboard</h1>

        <div style={{ display: "flex", gap: "10px" }}>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>

  {/* Dark Mode Toggle */}
  <button
    onClick={() => setDark(!dark)}
    style={{
      padding: "8px 14px",
      borderRadius: "20px",
      border: "none",
      background: dark ? "#1f2937" : "#e5e7eb",
      color: dark ? "#fff" : "#000",
      cursor: "pointer",
      fontSize: "14px",
      transition: "0.3s"
    }}
  >
    {dark ? "🌙 Dark" : "☀️ Light"}
  </button>

  {/* Role */}
  <select
    value={role}
    onChange={(e) => setRole(e.target.value)}
    style={{
      padding: "8px 16px",
      borderRadius: "20px",
      border: "1px solid #ccc",
      background: dark ? "#1f2937" : "#fff",
      color: dark ? "#fff" : "#000",
      cursor: "pointer"
    }}
  >
    <option>Viewer</option>
    <option>Admin</option>
  </select>

</div>
        </div>
      </div>

      {/* OVERVIEW */}
      <h2 style={{ marginTop: "30px" }}>Overview</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "15px" }}>
        <Card title="Total Balance" value={`₹${totalIncome - totalExpense}`} theme={theme}/>
        <Card title="Income" value={`₹${totalIncome}`} color="#22c55e" theme={theme}/>
        <Card title="Expense" value={`₹${totalExpense}`} color="#ef4444" theme={theme}/>
      </div>

      {/* INSIGHTS */}
      <h2 style={{ marginTop: "30px" }}>Insights</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "15px" }}>
        <Card title="Income" value={`₹${totalIncome}`} theme={theme}/>
        <Card title="Expense" value={`₹${totalExpense}`} theme={theme}/>
        <Card title="Savings" value={`₹${totalIncome-totalExpense}`} theme={theme}/>
        <Card title="Transactions" value={transactions.length} theme={theme}/>
      </div>

      {/* TRANSACTIONS */}
      <h2 style={{ marginTop: "30px" }}>Transactions</h2>

      {permissions[role].canAdd && (
        <button onClick={handleAdd} style={btn()}>+ Add</button>
      )}

      <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
        <input placeholder="Search" value={search} onChange={(e)=>setSearch(e.target.value)} style={inputStyle}/>
        <select onChange={(e)=>setFilter(e.target.value)} style={inputStyle}>
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {/* ✅ ROW LAYOUT */}
      <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "15px",
    marginTop: "15px"
  }}
>
  {processedTransactions.map((t) => (
    <motion.div
      key={t.id}
      whileHover={{ scale: 1.02 }}
      style={{
        padding: "15px",
        borderRadius: "10px",
        background: theme.card,
        border: `1px solid ${theme.border}`
      }}
    >
      <h3>{t.category}</h3>
      <p>₹{t.amount}</p>
      <p>{t.date}</p>
      <p style={{ color: t.type === "income" ? "#22c55e" : "#ef4444" }}>
        {t.type}
      </p>

      {permissions[role].canDelete && (
        <button onClick={() => handleDelete(t.id)} style={btn()}>
          Delete
        </button>
      )}
    </motion.div>
  ))}
</div>

      {/* CHART SWITCH */}
      <div style={{ marginTop: "30px" }}>
        <button onClick={()=>setView("line")} style={btn()}>Line</button>
        <button onClick={()=>setView("pie")} style={btn()}>Pie</button>
      </div>

      {/* LINE */}
      {view === "line" && (
        <div style={{ height: 300 }}>
          <ResponsiveContainer>
            <LineChart data={[
              { month: "Jan", balance: 20000 },
              { month: "Feb", balance: 30000 },
              { month: "Mar", balance: 50000 }
            ]}>
              <CartesianGrid stroke={theme.border}/>
              <XAxis dataKey="month"/>
              <YAxis/>
              <Tooltip/>
              <Line dataKey="balance" stroke="#57c7ff"/>
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* PIE WITH TOOLTIP */}
      {view === "pie" && (
        <div style={{ height: 300 }}>
          <ResponsiveContainer>
            <PieChart>
              <Tooltip />
              <Pie data={[
                { name: "Food", value: 8000 },
                { name: "Rent", value: 10000 },
                { name: "Shopping", value: 2000 }
              ]} dataKey="value">
                {COLORS.map((c,i)=><Cell key={i} fill={c}/>)}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

    </div>
  );
}

const inputStyle = {
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const btn = () => ({
  padding: "8px 12px",
  borderRadius: "6px",
  background: "#57c7ff",
  border: "none",
  cursor: "pointer"
});

function Card({ title, value, color, theme }) {
  return (
    <motion.div whileHover={{ scale: 1.05 }} style={{
      padding: "20px",
      borderRadius: "10px",
      background: theme.card,
      border: `1px solid ${theme.border}`
    }}>
      <p>{title}</p>
      <h2 style={{ color }}>{value}</h2>
    </motion.div>
  );
}

export default App;