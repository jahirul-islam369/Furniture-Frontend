import { useContext } from "react";
import { Navigate, useNavigate } from "react-router";
import "../../Style/Loading.css";
import { AuthContext } from "../Context/AuthContext";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="flex justify-center min-h-[500px] items-center">
        <div className="illusion"></div>

        <a
          style={{ color: "#000" }}
          href="https://codepen.io/uzcho_/pens/popular/?grid_type=list"
          className="me"
        ></a>
      </div>
    );
  }

  if (!user?.email) {
    // return navigate("/login");
    const modal = document.getElementById("auth_modal");
    if (modal) {
      modal.showModal();
    }
    return modal;
  }

  return <>{children}</>;
};

export default PrivateRoute;
