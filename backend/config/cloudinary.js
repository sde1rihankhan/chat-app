import { v2 as cloudinary } from "cloudinary";
import "dotenv/config.js"
import fs from "fs"

const uploadOnCloudinary = async (filePath) => {
  cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET,
  });

  try {
    const uploadResult = await cloudinary.uploader.upload(filePath);

    return uploadResult.secure_url;

  } catch (error) {
    console.log("Cloudinary Error:", error);
    return null;

  } finally {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
};

export default uploadOnCloudinary