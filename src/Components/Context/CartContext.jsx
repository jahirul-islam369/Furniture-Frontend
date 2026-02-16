import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { AuthContext } from "./AuthContext";
import useFetch from "../../hook/useFetch";
import axiosPublic from "../../Config/axiosPublic";

export const CartContext = createContext();

// const CartProvider = ({ children }) => {
//   const [cartState, setCartState] = useState([]);
//   const { user } = useContext(AuthContext);
//   const email = user?.email;

//   // const { data: cartData, refetch ,error} = useFetch(`cart/${user.email}`);

//   const {
//     data: cartData,
//     refetch,
//     error,
//   } = useFetch(email ? `cart/${email}` : null);

//   useEffect(() => {
//     if (user?.email) {
//       refetch();
//     }
//   }, [user?.email]);

//   useEffect(() => {
//     setCartState(cartData);
//   }, [cartData]);

//   console.log(cartState);

//   const handleUpdateQuantity = async(id, newQuantity) => {

// //     Optimistic Update মানে কী?
// // "ধরে নিই request সফল হবেই, তাই আগেই UI update করি"
//     setCartState((prev) => prev.map((item) => (item._id == id ? {...item, quantity:newQuantity || 1} : item)));

//     try {
//       const result = await axiosPublic.patch(`/cart/${id}`, {
//         quantity: newQuantity,
//       });
//       console.log(result);
//       //   refetch(); // DB theke new data asbe

//       //   Optimistic Update use korle refetch use korar dorkar nai ... Optimistic Updatebest practic for production lavel...
//       // Optimistic Update use na korle refetch() dite hobe...UI slow hobe
//     } catch (error) {
//         console.log(error)
//     }
//   };

//   return (
//     <CartContext.Provider
//       value={{
//         cartState,
//         refetch,
//         handleUpdateQuantity,
//         error: error?.response?.data?.error,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };



const CartProvider = ({ children }) => {
  const [cartState, setCartState] = useState([]);
  const { user } = useContext(AuthContext);

  const email = user?.email;

  const {
    data: cartData,
    refetch,
    error,
  } = useFetch(email ? `cart/${email}` : null);

  useEffect(() => {
    setCartState(cartData);
  }, [cartData]);

  const handleUpdateQuantity = async (id, newQuantity) => {
    // optimistic update
    setCartState((prev) =>
      prev.map((item) =>
        item._id === id ? { ...item, quantity: newQuantity || 1 } : item,
      ),
    );

    try {
      await axiosPublic.patch(`/cart/${id}`, {
        quantity: newQuantity,
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cartState,
        refetch,
        handleUpdateQuantity,
        error: error?.response?.data?.error,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
export default CartProvider;
