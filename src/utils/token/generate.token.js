import jwt from "jsonwebtoken";

export const GeneratToken = async ({ payload = {}, SEGNETURE, expiren }) => {
  return jwt.sign(payload, SEGNETURE, expiren);
};
