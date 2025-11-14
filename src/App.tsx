import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import "./App.css";
import { Button } from "./components/ui/button";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import { AuthProvider } from "./context/AuthProvider";
import { useAuth } from "./hooks/useAuth";
import Login from "./pages/Login";
import PrivateRoute from "./lib/PrivateRoute";
import ThemeToggle from "./components/ui/ThemeToggle";

function Header() {
  const {token, logout} = useAuth();
  return (
    <div className="sticky top-0 z-10 bg-white shadow-md w-full flex gap-4 p-4 justify-center items-center border-b">
      <Button asChild className= "bg-orange-400 hover:bg-yellow-300 font-semibold">
        <Link to="/">🏠 Home</Link>
      </Button>

      {token && (
      <Button asChild className= "bg-gray-300 hover:bg-green-300 text-black font-semibold">
        <Link to="/products">🛠 Products</Link>
      </Button>
      )}

      <Button asChild className= "bg-gray-300 hover:bg-yellow-300 text-black font-semibold">
        <Link to="/cart">🛒 Cart</Link>
      </Button>

      {token? (
        <Button onClick={logout} variant="destructive" >Logout</Button>
      ) : (
        <Button asChild variant="outline" className="bg-gray-300 hover:bg-yellow-300 text-black font-semibold">
          <Link to="/login">Login</Link>
        </Button>
      )}
      <ThemeToggle/>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
    <BrowserRouter>
      <Header />
      <main className="max-w-5xl mx-auto p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/products" element={
            <PrivateRoute>
            <Products/>
            </PrivateRoute>
          }></Route>
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </main>
    </BrowserRouter>
    </AuthProvider>
  )
}

export default App;
