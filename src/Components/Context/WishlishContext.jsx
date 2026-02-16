import { createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import useFetch from "../../hook/useFetch";

export const WishlistContext = createContext();

const WishlistProvider = ({ children }) => {
  const [wishlistState, setWishlistState] = useState([]);
  const { user } = useContext(AuthContext);

  const email = user?.email;

  const {
    data: wishlistData,
    refetch,
    error,
  } = useFetch(email ? `wishlist/${email}` : null);

  useEffect(() => {
    setWishlistState(wishlistData);
  }, [wishlistData]);

  return (
    <WishlistContext.Provider
      value={{
        wishlistState,
        refetch,
        error: error?.response?.data?.error,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
export default WishlistProvider;
