import React, { useContext, useState } from "react";
import logo from "../../assets/Home/furniro-logo.png";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import axiosPublic from "../../Config/axiosPublic";
import PageName from "../Shared/PageName";
import { FaUserLarge } from "react-icons/fa6";
import Signup from "./Signup";

const Login = ({ switchToSignup }) => {
  const [error, setError] = useState(false);

  const { loginUser, signInWithGoogle, signInWithGithub } =
    useContext(AuthContext);
  const navigate = useNavigate();

   const closeLoginModal = () => {
     const isMobile = window.innerWidth < 1024;

     if (isMobile) {
       const modal2 = document.getElementById("auth_modal2");
       if (modal2) modal2.close();
     } else {
       const modal = document.getElementById("auth_modal");
       if (modal) modal.close();
     }
   };


  const handleSubmit = async(e) => {
    e.preventDefault();
    setError("");
    
    const email = e.target.email.value;
    const password = e.target.password.value;

    if (!email && !password) {
      return setError("Email and password is required");
    }

      // loginUser(email, password)
      //   .then((user) => {
      //     axiosPublic
      //       .post("/jwt", { email: user.user.email })
      //       .then((res) => console.log(res.data));
      //   })
      //   .catch((err) => console.log(err));

      // console.log({ email, password });
      // navigate("/user");
  
       try {
    //  Firebase দিয়ে লগইন করা
    const userCredential = await loginUser(email, password);
    const user = userCredential.user;
    console.log("Login Success:", user.email);

   
    try {
      const jwtRes = await axiosPublic.post("/jwt", { email: user.email });
      console.log("JWT Done:", jwtRes.data);
    } catch (jwtErr) {
      console.error("JWT Error:", jwtErr);
    }

   closeLoginModal();

    navigate("/");

  } catch (err) {
    console.error("Login Error:", err);
    
    // ফায়ারবেস এরর মেসেজ হ্যান্ডেল করা
    if (err.code === "auth/invalid-credential") {
      setError("Invalid email or password");
    } else if (err.code === "auth/user-not-found") {
      setError("No user found with this email");
    } else {
      setError("Something went wrong. Please try again.");
    }
  }
    };

  // const handleGoogleSignin = () => {
  //   signInWithGoogle()
  //     .then((res) => {
  //       return axiosPublic.post("/jwt", { email: res.user.email });
  //     })
  //     .then((res) => {
  //       console.log(res.data);
  //       navigate("/user"); // এখন cookie set হওয়ার পরে navigate
  //     })
  //     .catch((err) => console.log(err));
  // };
  const handleGoogleSignin = async () => {
    try {
      const res = await signInWithGoogle();
      const user = res?.user;
      if (!user) {
        console.error("No user found");
        return;
      }
      console.log("Google User:", user);

     
      const jwtRes = await axiosPublic.post("/jwt", { email: user.email });
      console.log("JWT Response:", jwtRes.data);

     
      const userData = {
        name: user.displayName,
        email: user.email,
      };

      
      try {
        await axiosPublic.post("/user", userData);
      } catch (dbErr) {
        console.log("User might already exist in DB or other DB error", dbErr);
      }

     
       closeLoginModal();
      navigate("/");
    } catch (err) {
      console.log("Google Login Error:", err);
    }
  };
  
  // const handleGithubSignin = () => {
  //   signInWithGithub()
  //     .then((res) => {
  //       return axiosPublic.post("/jwt", { email: res.user.email });
  //     })
  //     .then((res) => {
  //       console.log(res.data);
  //       navigate("/user");
  //     })
  //     .catch((err) => console.log(err));
  // };

  const handleGithubSignin = async () => {
    try {
      const res = await signInWithGithub();
      const user = res?.user;

      if (!user) {
        console.error("No user found");
        return;
      }
      console.log("Github User:", user);

      const jwtRes = await axiosPublic.post("/jwt", { email: user.email });
      console.log("JWT Response:", jwtRes.data);

      const userData = {
        name: user.displayName,
        email: user.email,
      };

      try {
        await axiosPublic.post("/user", userData);
      } catch (dbErr) {
        console.log("User might already exist in DB or other DB error", dbErr);
      }

       closeLoginModal();
      navigate("/");
    } catch (err) {
      console.log("Google Login Error:", err);
    }
  };

  return (
    <div>
      <div className="  flex  justify-center items-center ">
        <div className="w-full bg-[light] shadow-lg p-8 ">
          <div
            onClick={() => navigate("/")}
            className="flex justify-center items-center gap-2 mb-10"
          >
            <img src={logo} alt="" className="w-16" />

            <div>
              <h2 className="text-2xl font-bold">Furniture</h2>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <fieldset className="fieldset">
              <label className="label font-semibold text-lg">Email*</label>
              <input
                type="email"
                className="input w-full focus:outline-0 focus:border-p"
                placeholder="Enter your email"
                name="email"
                required
              />
              <label className="label font-semibold text-lg">Password*</label>
              <input
                type="password"
                className="input w-full focus:outline-0 focus:border-p"
                placeholder="Password"
                required
                name="password"
              />

              <div className="flex justify-between my-2  text-lg">
                <div>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="checkbox rounded-sm checked:text-white checked:bg-p me-2"
                  />
                  Remember Me
                </div>
                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>
              </div>
              <p>{error}</p>

              <div className="flex justify-between text-lg">
                <button
                  type="submit"
                  className="btn btn-neutral mt-4 border-0 bg-p text-white"
                >
                  Login
                </button>
                {/* <Link to={"/signup"}>Signup ?</Link> */}
                <div>
                  {/* Open the modal using document.getElementById('ID').showModal() method */}
                  <div className="flex flex-col justify-end">
                    Create a account?
                    <button
                      type="button"
                      onClick={switchToSignup}
                      className=" text-p m-2 text-xl flex justify-end"
                    >
                      SignUp
                    </button>
                  </div>
                </div>
              </div>
            </fieldset>
          </form>

          <div className="divider text-xl">OR</div>

          <button
            onClick={handleGoogleSignin}
            className="flex cursor-pointer active:scale-95 duration-300 items-center gap-2 w-full justify-center py-2 bg-base-200 text-lg"
          >
            <FcGoogle /> Continue With Google
          </button>

          <button
            onClick={handleGithubSignin}
            className="flex mt-2 cursor-pointer active:scale-95 duration-300 items-center gap-2 w-full justify-center py-2 bg-base-200 text-lg"
          >
            <FaGithub /> Continue With Github
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
