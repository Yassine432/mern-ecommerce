import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ProductDetails from "./pages/ProductDetails";
import CartPage from "./pages/CartPage";
import LoginPage from "./pages/LoginPage";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import RegisterPage from "./pages/RegisterPage";
import { UserProvider } from "./context/UserContext";
import CheckoutPage from "./pages/CheckoutPage";
import PlaceOrderPage from "./pages/PlaceOrderPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";
import MyOrdersPage from "./pages/MyOrdersPage";
// Global components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Context providers
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
   <Provider store={store}>
    <UserProvider>
     <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />

          <main className="flex-grow w-full px-4 py-8">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/place-order" element={<PlaceOrderPage />} />
              <Route path="/order-success" element={<OrderSuccessPage />} />
              <Route path="/orders" element={<MyOrdersPage />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>     
    </AuthProvider>
    </UserProvider>
    </Provider>
  );
}

export default App;
