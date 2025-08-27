import jwt from "jsonwebtoken";

export const generateJwtToken = (id) => {
  return jwt.sign(
    {
      userId: id,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};
