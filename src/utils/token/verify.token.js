import jwt from "jsonwebtoken";

export const VERIFY = async ({ token, SEGNETURE }) => {
  return jwt.verify(token, SEGNETURE);
};
