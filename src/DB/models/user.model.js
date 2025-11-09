import mongoose from "mongoose";
import { roles } from "../../middleware/auth.js";

export const enumGender = {
  Male: "male",
  Female: "famale",
};

const userschema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      minLingth: 3,
      maxLingth: 10,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      match: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
    },
    password: {
      type: String,
      required: true,
      min: 5,
    },
    phone: {
      type: String,
      required: true,
      min: 10,
      max: 12,
    },
    gender: {
      type: String,
      required: true,
      enum: Object.values(enumGender),
    },
    role: {
      type: String,
      enum: Object.values(roles),
      default: "user",
    },
    confirmed: {
      type: Boolean,
      default: false,
    },
    passwordChangedAT: Date,
    freezeAcount: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Usermodel = mongoose.model("users", userschema);
export default Usermodel;
