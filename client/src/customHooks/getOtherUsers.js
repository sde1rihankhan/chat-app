import axios from "axios"; // API request ke liye.
import { useEffect } from "react"; // Effect chalane ke liye.
import { useDispatch, useSelector } from "react-redux"; // Redux action dispatch karne ke liye.
import { setOtherUser } from "../redux/userSlice"; // User data update karne ka action.

const useGetOtherUsers = () => { // Custom hook ka naam use se start hota hai.
  const dispatch = useDispatch(); // Redux dispatch function.
  const { userData } = useSelector((state) => state.user);

  useEffect(() => { // Component mount hone par user fetch karo.

    if (!userData) return;

    const fetchUser = async () => { // Async API call.
      try { // Request errors handle karo.
        const result = await axios.get( // Current user fetch karo.
          `${import.meta.env.VITE_URL}/api/user/othersUser`, // Backend URL.
          { withCredentials: true } // Cookie request ke saath bhejo.
        ); // Request complete.

        // console.log("API Response:", result.data);
        dispatch(setOtherUser(result.data)); // Response Redux mein save karo.
      } catch (error) { // Error handle karo.
        console.log(error); // Error console mein dikhao.
      } // Catch block end.
    }; // Fetch function end.

    fetchUser(); // Fetch function call karo.
  }, [dispatch, userData?._id]); // userData dependency nahi hai.
}; // Hook end.

export default useGetOtherUsers; // Hook export karo.
