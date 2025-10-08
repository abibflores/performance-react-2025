import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import DataFetcher from "./pages/DataFetcher";
import ProductList from "./pages/ProductList";
import OptimizedProductList from "./pages/OptimizedProductList";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <nav>
          <Link to="/">Inicio</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/data">DataFetcher</Link>
          <Link to="/products">ProductList</Link>
          <Link to="/optimized">Optimized</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/data" element={<DataFetcher />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/optimized" element={<OptimizedProductList />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
