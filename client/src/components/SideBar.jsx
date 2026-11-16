import React, { useState } from "react";
import { useSelector } from "react-redux";
import userdp from "../assets/user.png";
import { Search } from "lucide-react";


const SideBar = () => {
  const { userData } = useSelector((state) => state.user);
  // console.log(userData.name);
  const [search, setSearch] = useState(false)

  return (
    <div className="lg:w-[30%] w-full h-full bg-slate-200">
      <div className=' className="w-full h-[200px] bg-[#20c7ff] rounded-b-[30%] shadow-gray-400 shadow-lg flex flex-col justify-center px-5'>
        <h1 className="text-white font-bold text-2xl">Chatly</h1>
        <div className="w-full flex justify-between items-center">
          <h1 className="text-gray-800 font-bold text-2xl">
            Hey , {userData.name}
          </h1>
          <div className="w-[45px] h-[45px] rounded-full flex justify-center items-center shadow-gray-500 shadow-lg">
            <img
              className="h-[100%] rounded-full object-cover"
              src={userData.image || userdp}
              alt=""
            />
          </div>
        </div>
        <div>
        <div className="w-[45px] h-[45px] rounded-full flex justify-center items-center shadow-gray-500 shadow-lg bg-white">
            <Search/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
