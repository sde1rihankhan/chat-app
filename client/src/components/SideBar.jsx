import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import userdp from "../assets/user.png";
import { ArrowLeftIcon, Search, X } from "lucide-react";
import axios from "axios";
import {
  setOtherUser,
  setSearchData,
  setSelectedUser,
  setUserData,
} from "../redux/userSlice";
import { useNavigate } from "react-router-dom";

const SideBar = () => {
  const { userData, otherUser, selectedUser, onlineUsers, searchData } =
    useSelector((state) => state.user);
  // console.log(userData._id);
  // console.log(otherUser._id);
  const [search, setSearch] = useState(false);
  const [searchUsers, setSearchUsers] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogOut = async () => {
    try {
      await axios.post(
        `${import.meta.env.VITE_URL}/api/user/logout`,
        {},
        {
          withCredentials: true,
        }
      );
  
      dispatch(setUserData(null));
      dispatch(setOtherUser([]));
      dispatch(setSelectedUser(null));
  
      navigate("/login", { replace: true });
    } catch (error) {
      console.log("Logout error:", error);
    }
  };

  const handleSearch = async () => {
    try {
      let result = await axios.get(
        // Query parameter mein search value pass karo.
        `${import.meta.env.VITE_URL}/api/user/search?query=${encodeURIComponent(
          //           // Space aur & ko URL-safe format mein badalta hai.
          // encodeURIComponent("Rihan & Khan"); // "Rihan%20%26%20Khan"

          searchUsers
        )}`,
        {
          withCredentials: true,
        }
      );

      dispatch(setSearchData(result.data));
      setSearchData("");
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (searchUsers) {
      handleSearch();
    }
  }, [searchUsers]);

  return (
    <div
      className={`lg:w-[30%] w-full h-full relative overflow-hidden bg-slate-200 lg:block ${
        !selectedUser ? "block" : "hidden"
      }`}
    >
      <div
        onClick={handleLogOut}
        className="w-11 h-11 rounded-full flex justify-center items-center shadow-gray-500 text-gray-700 shadow-lg bg-[#20c7ff] cursor-pointer absolute bottom-2 left-2"
      >
        <ArrowLeftIcon className={`hover:not-checked:${"hii"}`} />
      </div>

{/* Sirf search text hone par results ya message dikhayen */}
      {searchUsers.length > 0 && (
        <div className="flex items-center absolute bg-white w-full h-[450px] pt-5 overflow-y-auto flex-col gap-2.5 top-[250px] z-[150]">
           {/* Users milne par existing UI render karein */}
          {searchData?.length > 0 ? (
            searchData?.map((user) => (
              <div
                key={user._id}
                onClick={() => {
                  dispatch(setSelectedUser(user)); // User select karein
                  setSearchUsers(""); // Search text clear karein
                  setSearch(false); // Search close karein
                }}
                className="w-[95%] h-15 flex items-center gap-5 border-b-2 border-gray-500 bg-white p-2.5 hover:bg-[#8ccbff] cursor-pointer" //rounded-full
              >
                <div className="relative rounded-full">
                  <div
                    key={user._id}
                    className="w-12 h-12 rounded-full flex justify-center items-center bg-white"
                  >
                    <img
                      className="h-full rounded-full object-cover"
                      src={user.image || userdp}
                      alt=""
                    />
                    {/* {onlineUsers.includes(user._id) && (
                      <span className="w-3.5 h-3.5 rounded-full bg-[#3aff20] absolute bottom-1 right-[-1px] shadow-gray-500 shadow-md"></span>
                    )} */}
                  </div>
                </div>
                <h1 className="text-gray-800 font-semibold text-lg">
                  {user.name || user.userName}
                </h1>
              </div>
            ))
          ) : (
            // Koi matching user na mile to message dikhayen
            <p className="text-gray-500">No users found</p>
          )}
        </div>
      )}

      <div className=' className="w-full h-75 bg-[#20c7ff] rounded-b-[30%] shadow-gray-400 shadow-lg flex flex-col justify-center px-5'>
        <h1 className="text-white font-bold text-2xl">Chatly</h1>
        <div className="w-full flex justify-between items-center">
          <h1 className="text-gray-800 font-bold text-2xl">
            Hey , {userData.name || "User"}
          </h1>
          <div
            onClick={() => navigate("/profile")}
            className="w-13 h-13 rounded-full flex justify-center items-center shadow-gray-500 shadow-lg cursor-pointer bg-white"
          >
            <img
              className="h-full rounded-full object-cover"
              src={userData.image || userdp}
              alt=""
            />
          </div>
        </div>
        <div className="w-full flex items-center gap-5 mt-3 overflow-y-auto py-5">
          {!search ? (
            <>
              <div
                onClick={() => setSearch(true)}
                className="w-13 h-13 rounded-full flex justify-center items-center shadow-gray-500 shadow-lg bg-white cursor-pointer mt-3"
              >
                <Search />
              </div>
              {/* {otherUser.map((user) => {
                console.log(user.userName);
                
              }
                
              )} */}

              {otherUser.map(
                (user) =>
                  onlineUsers?.includes(user._id) && (
                    <div
                      onClick={() => dispatch(setSelectedUser(user))}
                      className="relative rounded-full shadow-gray-500 shadow-lg mt-3"
                    >
                      <div
                        key={user._id}
                        className="w-12 h-12 rounded-full flex justify-center items-center bg-white"
                      >
                        <img
                          className="h-full rounded-full object-cover"
                          src={user.image || userdp}
                          alt=""
                        />
                        <span className="w-3.5 h-3.5 rounded-full bg-[#3aff20] absolute bottom-1 right-[-1px] shadow-gray-500 shadow-md"></span>
                      </div>
                    </div>
                  )
              )}
            </>
          ) : (
            <form className="w-full h-13 shadow-gray-500 shadow-lg bg-white flex items-center px-3 mt-3 gap-3 rounded-2xl relative">
              <Search />
              <input
                type="text"
                placeholder="Search users"
                className="outline-none h-full w-full border-0 text-lg"
                onChange={(e) => setSearchUsers(e.target.value)}
                value={searchUsers}
              />
              <X onClick={() => setSearch(false)} className="cursor-pointer" />
            </form>
          )}
        </div>
      </div>

      <div className="w-full h-[49%] overflow-auto flex flex-col gap-5 items-center mt-5">
        {otherUser.map((user) => (
          <div
            key={user._id}
            onClick={() => dispatch(setSelectedUser(user))}
            className="w-[95%] h-12 flex items-center gap-5 shadow-gray-500 shadow-lg bg-white rounded-full hover:bg-[#8ccbff] cursor-pointer"
          >
            <div className="relative rounded-full shadow-gray-500 shadow-lg">
              <div
                key={user._id}
                className="w-12 h-12 rounded-full flex justify-center items-center bg-white"
              >
                <img
                  className="h-full rounded-full object-cover"
                  src={user.image || userdp}
                  alt=""
                />
                {onlineUsers?.includes(user._id) && (
                  <span className="w-3.5 h-3.5 rounded-full bg-[#3aff20] absolute bottom-1 right-[-1px] shadow-gray-500 shadow-md"></span>
                )}
              </div>
            </div>
            <h1 className="text-gray-800 font-semibold text-lg">
              {user.name || user.userName}
            </h1>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SideBar;
