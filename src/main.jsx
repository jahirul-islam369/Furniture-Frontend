import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { RouterProvider } from "react-router";
import router from "./Components/Route/Route.jsx";
import AuthProvider from "./Components/Context/AuthContext.jsx";
import CartProvider from "./Components/Context/CartContext.jsx";
import { Toaster } from "react-hot-toast";
import WishlistProvider from "./Components/Context/WishlishContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <Toaster position="top-right" reverseOrder={false} />
          <RouterProvider router={router} />
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  </StrictMode>,
);
