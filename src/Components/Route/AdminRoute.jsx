// import { useContext } from "react";
// import { Navigate, useLocation, useNavigate } from "react-router";
// import "../../Style/Loading.css";
// import { AuthContext } from "../Context/AuthContext";
// import useAdmin from "../../hook/useAdmin";

// const AdminRoute = ({ children }) => {
//   const { user, loading } = useContext(AuthContext);
//   const [isAdmin, adminLoading] = useAdmin();
//   const currentLocation = useLocation(); 

//   console.log(isAdmin);
//   console.log(adminLoading);

//   if (loading || adminLoading) {
//     return (
//       <div className="flex justify-center min-h-[500px] items-center">
//         <div className="illusion"></div>

//         <a
//           style={{ color: "#000" }}
//           href="https://codepen.io/uzcho_/pens/popular/?grid_type=list"
//           className="me"
//         ></a>
//       </div>
//     );
//   }

//   if (!user || !isAdmin) {
//     return (
//       <Navigate
//         to="/"
//         // currentLocation.pathname ব্যবহার করুন (গ্লোবাল location নয়)
//         state={{ from: currentLocation.pathname, showModal: true }}
//         replace
//       />
//     );
//   }

//   // if (!user?.email) {
//   //   // return navigate("/login");
//   //   return (
//   //     <Navigate to="/" state={{ from: location, showModal: true }} replace />
//   //   );
//   // }

//   // if (!isAdmin) {
//   // return (
//   //   <Navigate to="/" state={{ from: location, showModal: true }} replace />
//   // );
//   // }

//   return <>{children}</>;
// };

// export default AdminRoute;

import { useContext } from "react";
// নিশ্চিত করুন এখানে 'react-router-dom' আছে, শুধু 'react-router' নয়
import { Navigate, useLocation } from "react-router-dom";
import "../../Style/Loading.css";
import { AuthContext } from "../Context/AuthContext";
import useAdmin from "../../hook/useAdmin";

const AdminRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const [isAdmin, adminLoading] = useAdmin();
  const location = useLocation(); // এটি রিঅ্যাক্ট রাউটারের লোকেশন অবজেক্ট

  if (loading || adminLoading) {
    return (
      <div className="flex justify-center min-h-[500px] items-center">
        <div className="illusion"></div>
      </div>
    );
  }

  // যদি এডমিন না হয়, তবে হোম পেজে রিডাইরেক্ট হবে
  if (!user || !isAdmin) {
    return (
      <Navigate
        to="/"
        // শুধুমাত্র একটি সিম্পল স্ট্রিং পাঠান, কোনো অবজেক্ট নয়
        state={{ showModal: true, returnPath: location.pathname }}
        replace
      />
    );
  }

  return children;
};

export default AdminRoute;
