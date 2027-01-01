import uploadOnCloudinary from "../config/cloudinary.js";
import genToken from "../config/token.js";
import { User } from "../models/userModel.js";
import bcrypt from "bcryptjs";

export const signUp = async (req, resp) => {
  try {
    const { userName, email, password } = req.body;
    const checkUserName = await User.findOne({ userName }); // Ek matching user ya null milega
    if (checkUserName) {
      return resp.status(400).json({
        message: "UserName already exists",
      });
    }

    const checkUserEmail = await User.findOne({ email }); // Ek matching email ya null milega
    if (checkUserEmail) {
      return resp.status(400).json({
        message: "Email already exists",
      });
    }

    if (password.length < 4) {
      return resp.status(400).json({
        message: "password must be at least 4 characters",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      userName,
      email,
      password: hashedPassword,
    });

    const token = await genToken(user._id);

    resp.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "none", // Cross-site requests mein cookie allow karta hai.
      secure: true, // Cookie sirf HTTPS par send hoti hai.
    });

    await resp.status(201).json(user);
  } catch (error) {
    return resp.status(500).json({
      message: error.message,
    });
  }
};

export const login = async (req, resp) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return resp.status(400).json({
        message: "User dose not exist",
      });
    }

    if (password.length < 4) {
      return resp.status(400).json({
        message: "password must be at least 4 characters",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return resp.status(400).json({
        message: "incorrect password ",
      });
    }
    const token = await genToken(user._id);

    resp.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "none", // Cross-site requests mein cookie allow karta hai.
      secure: true, // Cookie sirf HTTPS par send hoti hai.
    });

    await resp.status(200).json(user);
  } catch (error) {
    return resp.status(500).json({
      message: error.message,
    });
  }
};

export const logOut = async (req, resp) => {
  try {
    resp.clearCookie("token", { // Token cookie expire karo.
      httpOnly: true, // Login wali cookie ki setting match karo.
      sameSite: "none", // Cross-site cookie ke liye.
      secure: true, // HTTPS ke liye.
      path: "/", // Login wali cookie ka path match hona chahiye.
    }); // Login mein domain set hai toh wahi domain yahan bhi add karo.
    
    return resp.status(200).json({
      message: "User logout successfully",
    });
  } catch (error) {
    return resp.status(500).json({
      message: error.message,
    });
  }
};

export const getCurrentUser = async (req, resp) => {
  try {
    let userId = req.userId;
    // console.log(userId)
    let user = await User.findById(userId).select("-password");
    if (!user) {
      return resp.status(404).json({
        message: "User not found",
      });
    }
    return resp.status(200).json({
      user,
    });
  } catch (error) {
    return resp.status(500).json({
      message: error.message,
    });
  }
};

export const editProfile = async (req, resp) => {
  try {
    const { name } = req.body;
    // console.log("Received Name:", name);
    const updateData = { name };

    if (req.file) {
      const imageUrl = await uploadOnCloudinary(req.file.path);

      if (!imageUrl) {
        return resp.status(500).json({
          message: "Image upload failed",
        });
      }

      updateData.image = imageUrl;
    }

    const user = await User.findByIdAndUpdate(req.userId, updateData, {
      returnDocument: "after",
      runValidators: true,
    }).select("-password");

    if (!user) {
      return resp.status(404).json({
        message: "User not found",
      });
    }

    return resp.status(200).json({
      message: "Profile updated successfully",
      user,
    });
  } catch (error) {
    return resp.status(500).json({
      message: error.message,
    });
  }
};

// export const editProfile = async (req, resp) => {
//   try {
//     let { name } = req.body;
//     let image;
//     if (req.file) {
//       image = await uploadOnCloudinary(req.file.path);
//     }

//     let user = await User.findByIdAndUpdate(req.userId, {
//       name,
//       image,
//     });

//     if (!user) {
//       return resp.status(400).json({
//         message: "User not found",
//       });
//     }

//     return resp.status(200).json(user);
//   } catch (error) {
//     return resp.status(500).json({
//       message: `Profile error ${error}`,
//     });
//   }
// };

export const getOtherUsers = async (req, resp) => {
  try {
    const users = await User.find({
      _id: { $ne: req.userId },
    }).select("-password");

    return resp.status(200).json(users);
  } catch (error) {
    return resp.status(500).json({
      message: error.message,
    });
  }
};

export const search = async (req, resp) => {
  try {
    let { query } = req.query;
    if (!query) {
      return resp.status(400).json({
        message: "query is required",
      });
    }
    
    let users = await User.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { userName: { $regex: query, $options: "i" } },
      ],
    });

    return resp.status(200).json(users)
  } catch (error) {
    return resp.status(500).json({
      message: `search user error ${error.message}`,
    });
  }
};
