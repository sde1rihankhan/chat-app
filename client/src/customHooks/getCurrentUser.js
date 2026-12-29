import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

const useGetCurrentUser = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const result = await axios.get(
          `${import.meta.env.VITE_URL}/api/user/currentUser`,
          { withCredentials: true }
        );

        dispatch(setUserData(result.data));

      } catch (error) {
        if (error.response?.status === 401) {
          dispatch(setUserData(null));
        }

        console.log(error);
      }
    };

    fetchUser();
  }, [dispatch]);
};

export default useGetCurrentUser;





// import axios from "axios"; // API request ke liye.
// import { useEffect } from "react"; // Effect chalane ke liye.
// import { useDispatch } from "react-redux"; // Redux action dispatch karne ke liye.
// import { setUserData } from "../redux/userSlice"; // User data update karne ka action.

// const useGetCurrentUser = () => { // Custom hook ka naam use se start hota hai.
//   const dispatch = useDispatch(); // Redux dispatch function.

//   useEffect(() => { // Component mount hone par user fetch karo.
//     const fetchUser = async () => { // Async API call.
//       try { // Request errors handle karo.
//         const result = await axios.get( // Current user fetch karo.
//           `${import.meta.env.VITE_URL}/api/user/currentUser`, // Backend URL.
//           { withCredentials: true } // Cookie request ke saath bhejo.
//         ); // Request complete.
//         dispatch(setUserData(result.data)); // Response Redux mein save karo.
//       } catch (error) { // Error handle karo.
//         console.log(error); // Error console mein dikhao.
//       } // Catch block end.
//     }; // Fetch function end.

//     fetchUser(); // Fetch function call karo.
//   }, [dispatch]); // userData dependency nahi hai.
// }; // Hook end.

// export default useGetCurrentUser; // Hook export karo.
