import jwt from "jsonwebtoken";

const generateToken = (id, role, tokenId) => {
  return jwt.sign(
    {
      id,
      role,
      tokenId,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

export default generateToken;