
import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setMessages } from "../redux/messagesSlice";

const getMessage = () => {
  const dispatch = useDispatch();

  const { userData, selectedUser } = useSelector(
    (state) => state.user
  );

  useEffect(() => {
    if (!userData?._id || !selectedUser?._id) {
      dispatch(setMessages([]));
      return;
    }

    const fetchMessages = async () => {
      try {
        const result = await axios.get(
          `${import.meta.env.VITE_URL}/api/message/get/${selectedUser._id}`,
          { withCredentials: true }
        );

        dispatch(setMessages(result.data));

      } catch (error) {
        console.log("Message Error:", error.response?.data || error.message);
      }
    };

    fetchMessages();

  }, [selectedUser?._id, userData?._id, dispatch]);
};

export default getMessage;
