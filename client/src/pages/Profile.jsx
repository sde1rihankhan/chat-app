import React, { useEffect, useRef, useState } from "react";
import userImg from "../assets/user.png";
import { ArrowLeftIcon, Camera, Loader2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { setUserData } from "../redux/userSlice";

const Profile = () => {
  const { userData } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [name, setName] = useState(userData.name || "");
  const [frontendImage, setFrontendImage] = useState(userData.image || userImg);
  // console.log(userData.user.name);

  //   const [name, setName] = useState(userData?.user?.name || "");
  // const [frontendImage, setFrontendImage] = useState(
  //   userData?.user?.image || userImg
  // );
  // const [name, setName] = useState("");
  // const [frontendImage, setFrontendImage] = useState(userImg);
  const [backendImage, setBackendImage] = useState(null);
  const [loading, setLoading] = useState(false);
  let image = useRef();

  const handleImage = (e) => {
    let file = e.target.files[0];
    setBackendImage(file);
    setFrontendImage(URL.createObjectURL(file));
  };

  useEffect(() => {
    const user = userData?.user;

    if (!user) return;

    setName(user.name || "");
    setFrontendImage(user.image || userImg);
  }, [userData]);

  const handleProfile = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let formdata = new FormData();
      formdata.append("name", name);
      if (backendImage) {
        formdata.append("image", backendImage);
      }

      const result = await axios.put(
        `${import.meta.env.VITE_URL}/api/user/profile`,
        formdata,
        { withCredentials: true }
      );
      // console.log("Updated API Data:", result.data);
      // console.log("Updated Name:", result.data.user?.image);
      // console.log("Updated Name:", result.data.user?.name);
      // console.log("Updated Name:", result.data.user.name);
      navigate("/")
      dispatch(setUserData(result.data));
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-[100vh] bg-slate-200 flex flex-col justify-center items-center gap-8">
      <div
        className="fixed top-5 left-5 cursor-pointer"
        onClick={() => navigate("/")}
      >
        <ArrowLeftIcon className="text-gray-600" />
      </div>
      <div
        onClick={() => image.current.click()}
        className=" bg-white rounded-full border-2 border-[#20c7ff] shadow-gray-400 shadow-lg relative"
      >
        <div className="w-[150px] h-[150px] rounded-full flex justify-center items-center">
          <img
            className="h-[100%] rounded-full object-cover"
            src={frontendImage}
            alt=""
          />
        </div>
        <div className="absolute bottom-6 text-gray-700 right-0 w-8 h-8 rounded-full bg-[#20c7ff] flex justify-center items-center shadow-gray-400 shadow-lg">
          <Camera className="right-0 w-6 h-6 text-gray-700" />
        </div>
      </div>
      <form
        onSubmit={handleProfile}
        className="w-[95%] max-w-[500px] flex flex-col gap-5 items-center justify-center"
      >
        <input
          type="file"
          accept="image/*"
          ref={image}
          hidden
          onChange={handleImage}
        />
        <input
          type="text"
          placeholder="Enter your name"
          onChange={(e) => setName(e.target.value)}
          value={name}
          className="border-2 w-[90%] h-[38px] p-1 rounded-md border-[#20c7ff] bg-white shadow-gray-400 shadow-lg text-lg outline-none text-gray-700 px-2"
        />
        <input
          type="text"
          readOnly
          className="border-2 w-[90%] h-[38px] p-1 rounded-md border-[#20c7ff] bg-white shadow-gray-400 shadow-lg text-lg outline-none text-gray-400 px-2 cursor-no-drop"
          value={userData?.userName || ""}
        />
        <input
          type="text"
          readOnly
          className="border-2 w-[90%] h-[38px] p-1 rounded-md border-[#20c7ff] bg-white shadow-gray-400 shadow-lg text-lg outline-none text-gray-400 px-2 cursor-no-drop"
          value={userData?.email || ""}
        />
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
            Profile Updating...
          </>
        ) : (
          <button className="px-5 py-2.5 bg-[#20c7ff] shadow-gray-400 shadow-lg text-lg cursor-pointer w-[200px] mt-5 font-semibold hover:shadow rounded-md mt-3">
            Save Profile
          </button>
        )}
      </form>
    </div>
  );
};

export default Profile;
