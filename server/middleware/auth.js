import jwt from "jsonwebtoken";

const auth = (req, res, next) => {
  const authHeader = req.headers.authorization; // ✅ correct

  if (!authHeader) {
    return res.status(401).json({ message: "JWT is needed" });
  }

  const token = authHeader.split(" ")[1];

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "Invalid token" });
    }

    req.user = decoded;
    next(); // ✅ only runs if token is valid
  });
};

export default auth;
