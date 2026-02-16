import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Error from "../ErrorPage/Error";
import Home from "../Home/Home";

import Blog from "../Blog/Blog";
import Product from "../Product/Product";
import Faq from "../FAQ/Faq";

import Signup from "../Auth/Signup";
import Cart from "../Cart/Cart";

import UserLayout from "../Layout/UserLayout";
import Profile from "../User/Profile/UpdateProfile";
import Wishlist from "../Wishlist/Wishlist";
import AdminLayout from "../Layout/AdminLayout";
import OverView from "../Admin/OverViews/OverView";
import ManageProduct from "../Admin/ManageProducts/ManageProduct";
import ManageCategory from "../Admin/ManageCategories/ManageCategory";
import AddProduct from "../Admin/AddProduct/AddProduct";
import EditProduct from "../Admin/AddProduct/EditProduct";
import SuccessPage from "../Success/Success";
import MyOrder from "../MyOrder/MyOrder";
import ManageOrder from "../Admin/manageOrder/manageOrder";
import OrderDetails from "../Admin/OrderDetails/OrderDetails";
import PrivateRoute from "./PrivateRoute";
import ManageUser from "../Admin/ManageUser/ManageUser";
import AdminRoute from "./AdminRoute";

import ProductComparison from "../Comparison/Comparison";
import ContactSection from "../Contact/Contact";
import CartPage from "../Cart/CartPage";
import CheckoutPage from "../CheckOut/CheckOutPage";
import Comparison from "../Comparison/Comparison";
import AboutUs from "../About/AboutUs";
import ProductDatail from "../ProductDetail/ProductDatail";
import CartPageInAccount from "../Cart/CartPageInAccount";
import RatingAndReviews from "../RatingAndReviews/RatingAndReviews";
import ReturnAndRefund from "../ReturnAndRefund/ReturnAndRefund";
import Login from "../Auth/Login";
import PaymentFailed from "../Success/ssl-failed";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/shop",
        element: <Product />,
      },
      {
        path: "/about",
        element: <AboutUs />,
      },

      {
        path: "/comparison",
        element: <ProductComparison />,
      },
      {
        path: "/contact",
        element: <ContactSection />,
      },
      {
        path: "/product/:id",
        element: <ProductDatail />,
      },
      {
        path: "/blog",
        element: <Blog />,
      },
      {
        path: "/faq",
        element: <Faq />,
      },
      {
        path: "/signup",
        element: <Signup />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/cart",
        element: (
          <PrivateRoute>
            {" "}
            <Cart />{" "}
          </PrivateRoute>
          // <Cart />
        ),
      },
      {
        path: "/cartPage",
        element: <CartPage />,
      },
      {
        path: "/wishlist",
        element: <Wishlist />,
      },
      {
        path: "/checkoutPage",
        element: <CheckoutPage />,
      },
      {
        path: "/comparisonPage",
        element: <Comparison />,
      },
    ],
  },
  {
    path: "/user",
    element: (
      <PrivateRoute>
        <UserLayout />
      </PrivateRoute>
      // <UserLayout />
    ),
    errorElement: <Error />,
    children: [
      {
        path: "/user",
        element: <Profile />,
      },
      {
        path: "myOrder",
        element: <MyOrder />,
      },
      {
        path: "wishlist",
        element: <Wishlist />,
      },
      {
        path: "cart",
        element: <CartPageInAccount />,
      },

      {
        path: "returns",
        element: <ReturnAndRefund />,
      },

      {
        path: "reviews",
        element: <RatingAndReviews />,
      },
    ],
  },
  {
    path: "/admin",
    element: (
      <AdminRoute>
        <AdminLayout />
      </AdminRoute>
      // <AdminLayout />
    ),
    errorElement: <Error />,
    children: [
      {
        path: "/admin",
        element: <OverView />,
      },
      {
        path: "/admin/manageProduct",
        element: <ManageProduct />,
      },
      {
        path: "/admin/manageProduct/add",
        element: <AddProduct />,
      },
      {
        path: "/admin/manageProduct/edit/:id",
        element: <EditProduct />,
      },
      {
        path: "/admin/manageCategory",
        element: <ManageCategory />,
      },
      {
        path: "/admin/manageOrder",
        element: <ManageOrder />,
      },
      {
        path: "/admin/manageOrder/:id",
        element: <OrderDetails />,
      },
      {
        path: "/admin/manageUser",
        element: <ManageUser />,
      },
    ],
  },
  {
    path: "/success",
    element: <SuccessPage />,
  },
  {
    path: "/user/ssl-payment-failed",
    element: <PaymentFailed />,
  },
]);

export default router;
