import React, { useContext, useState } from "react";
import logo from "../../assets/Home/furniro-logo.png";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { updateProfile } from "firebase/auth";
import { auth } from "../../../firebase.config";
import axios from "axios";
import axiosPublic from "../../Config/axiosPublic";

const Signup = ({ switchToLogin }) => {
  const [error, setError] = useState(null);

  const { createUser, signInWithGoogle, signInWithGithub } =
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
    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

    if (!name && !email && !password && !confirmPassword) {
      setError("name, email, password, confirmPassword id required");
      return;
    }
    if (password !== confirmPassword) {
      setError("password didn't matched ");
      return;
    }

    if (!passwordRegex.test(password)) {
      setError(
        "password must includes atleast 1 uppercase , 1 lowercase , 1 digit and should be 8 character",
      );
      return;
    }

    setError("");
    // createUser(email, password)
    //   .then((res) => {
    //     console.log(res.user);
    //     if (res?.user?.email) {
    //       updateProfile(auth.currentUser, {
    //         displayName: name,
    //       }).then(() => {
    //         console.log(res);
    //         const user = {
    //           name: res.user.displayName,
    //           email: res.user.email,
    //         };
    //         console.log(user);
    //         axios.post("http://localhost:3000/user", user).then((res) => {
    //           axiosPublic
    //             .post("/jwt", { email: res.user.email })
    //             .then((res) => console.log(res.data));
    //         });

    //         navigate("/user/myOrder");
    //       });
    //     }
    //   })
    //   .catch((err) => console.log(err));

     try {
    // ১. ইউজার তৈরি করা
    const res = await createUser(email, password);
    console.log("User Created:", res.user);

    // ২. প্রোফাইল আপডেট করা (ডিসপ্লে নেম সেট করা)
    await updateProfile(auth.currentUser, {
      displayName: name,
    });

    const userData = {
      name: name,
      email: email,
    };

    // ৩. ডাটাবেসে ইউজার সেভ করা
    try {
      await axiosPublic.post("/user", userData);
      console.log("User saved to DB");
    } catch (dbErr) {
      console.log("DB Save Error (User might exist):", dbErr);
    }

    // ৪. JWT টোকেন নেওয়া
    try {
      const jwtRes = await axiosPublic.post("/jwt", { email: email });
      console.log("JWT Done:", jwtRes.data);
    } catch (jwtErr) {
      console.log("JWT Error:", jwtErr);
    }


     closeLoginModal();

    navigate("/");

  } catch (err) {
    console.error("Signup Error:", err);
    setError(err.message);
  }

    console.log({ name, email, password, confirmPassword });
  };

  const handleGoogleSignin = async () => {
    try {
      const res = await signInWithGoogle();
      const user = res?.user;
      if (!user) {
        console.error("No user found");
        return;
      }
      console.log("Google User:", user);

      // ১. JWT টোকেন নেওয়া
      const jwtRes = await axiosPublic.post("/jwt", { email: user.email });
      console.log("JWT Response:", jwtRes.data);

      // ২. ইউজার ডাটা সেভ করা
      const userData = {
        name: user.displayName,
        email: user.email,
      };

      // ইউজার ডাটাবেসে সেভ হোক বা না হোক (ইউজার আগে থেকেই থাকতে পারে), আমরা নেভিগেট করতে চাই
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
  
  const handleGithubSignin = async() => {
   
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
    <div className="flex  justify-center items-center ">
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
            <label className="label font-semibold text-lg">Name*</label>
            <input
              type="text"
              className="input w-full focus:outline-0 focus:border-p"
              placeholder="Enter your name"
              name="name"
              required
            />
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
            <label className="label font-semibold text-lg">
              Confirm Password*
            </label>
            <input
              type="password"
              className="input w-full focus:outline-0 focus:border-p"
              placeholder="Confirm Password"
              required
              name="confirmPassword"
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
            </div>
            <p>{error}</p>

            <div className="flex justify-between text-lg">
              <button
                type="submit"
                className="btn btn-neutral mt-4 border-0 bg-p text-white"
              >
                SignUp
              </button>
              {/* <Link to={"/login"}>Login ?</Link> */}
              <div className="flex flex-col  ">
                <p>Already have an account?</p>
                <button
                  type="button"
                  onClick={switchToLogin}
                  className="text-p m-2 text-xl flex justify-end"
                >
                  Login
                </button>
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
  );
};

export default Signup;
