import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser, setUserData } from "../redux/userSlice";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [fromdata, setFromdata] = useState({
    email: "",
    password: "",
  });
  // const navigate = useNavigate();
  const dispatch = useDispatch();
  // const { userData } = useSelector((state) => state.user);
  //useSelector ka use userData me se data lene ke liye
  // console.log(userData);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFromdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const resp = await axios.post( // Login request bhejo
        `${import.meta.env.VITE_URL}/api/user/login`, // Login endpoint
        fromdata, // Email aur password
        { // Request options
          headers: { "Content-Type": "application/json" }, // JSON body
          withCredentials: true, // Cross-origin auth cookie allow karo
        } // Options end
      ); // Request end
       // JSON body specify karo.

      if (resp.data) {
        setFromdata({email:"",password:""})
        // dispatch ka matlab hai data dalna
        //setUserData reducer hai or is ke ander data dal diya ab wo data userdata ke ander dal dega
        dispatch(setUserData(resp.data));
        dispatch(setSelectedUser(null));
        setError("");
        // navigate("/homepage");
      }
    } catch (error) {
      console.log(error);
      setError(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="w-full h-[100vh] bg-slate-200 flex items-center justify-center">
      <div className="w-full max-w-[500px] h-[600px] bg-white rounded-lg shadow-gray-400 shadow-lg flex flex-col gap-6">
        <div className="w-full h-[200px] bg-[#20c7ff] rounded-b-[30%] shadow-gray-400 shadow-lg flex items-center justify-center">
          <h1 className="text-gray-600 font-bold text-[30px]">
            Login to <span className="text-white">QuickChat</span>
          </h1>
        </div>
        <div className="bg-white p-5 rounded-3xl">
          <strong>Create your account</strong>
          <p className="text-gray-700">
            Enter given details below to create youe account
          </p>
          {/* <div className="flex gap-5 mt-5">
            <div className="grid gap-1">
              <strong>userName</strong>
              <input
                className="border-2 w-[61vh] h-[38px] p-1 rounded-md border-[#20c7ff] bg-white shadow-gray-300 shadow-lg"
                id="username"
                name="username"
                type="text"
                placeholder="John"
                required
              />
            </div>
          </div> */}
          <form onSubmit={submitHandler}>
          <div className="grid mt-3 gap-1">
            <strong>Email</strong>
            <input
              className="border-2 w-[61vh] h-[38px] p-1 rounded-md border-[#20c7ff] bg-white shadow-gray-300 shadow-lg"
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={fromdata.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid mt-3 gap-1">
            <strong>Password</strong>
            <div className="relative">
              <input
                className="border-2 w-[61vh] h-[38px] p-1 rounded-md border-[#20c7ff] bg-white shadow-gray-300 shadow-lg"
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                value={fromdata.password}
                onChange={handleChange}
                required
              />

              {showPassword ? (
                <Eye
                  onClick={() => setShowPassword(false)}
                  className="w-5 h-5 text-gray-700 absolute right-5 bottom-2"
                />
              ) : (
                <EyeOff
                  onClick={() => setShowPassword(true)}
                  className="w-5 h-5 text-gray-700 absolute right-5 bottom-2"
                />
              )}
            </div>
          </div>
          {error && <p className="text-red-500 mt-2">{error}</p>}
          <div className="grid gap-3 mt-5">
            <button
              // onClick={submitHandler}
              type="submit"
              className="cursor-pointer bg-taupe-950 text-white p-1 rounded-md mt-3"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Please wait
                </>
              ) : (
                "Login"
              )}
            </button>
            <p className="text-gray-700 text-sm text-center">
              Don’t have an account?{" "}
              <Link
                to={"/signup"}
                className="hover:underline cursor-pointer text-pink-800"
              >
                SignUp
              </Link>
            </p>
            {/* <button className="border p-1 rounded-md">Login with google</button> */}
          </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
