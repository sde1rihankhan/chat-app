import jwt from "jsonwebtoken";

export const isAuthenticated = async (req, resp, next) => {
  try {
    const authHeader = req.cookies.token;
    // console.log(req.headers.authorization);
    // console.log(req.cookies.token);

    if (!authHeader) {
      return resp.status(401).json({
        message: "Authorization token is missing or invalid",
      });
    }
    const verifyToken = jwt.verify(authHeader, process.env.JWT_SECRET); // Cookie token verify karo.
    console.log(verifyToken);
    req.userId = verifyToken.userId
    next()
    
  } catch (error) {
    return resp.status(500).json({
        message: error.message,
      }); 
  }
};
