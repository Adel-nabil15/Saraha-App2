import joi from "joi";
import { enumGender } from "../../DB/models/user.model.js";
import { GeneralRoules } from "../../utils/generalRouls.js";

// --------------------- signUpvalidat -----------------------------
export const signUpvalidat = {
  body: joi
    .object({
      name: joi.string().alphanum().min(3).max(10).required(),
      email: joi.string().email().required(),
      password: joi.string().min(5).required(),
      Cpassword: joi.string().valid(joi.ref("password")).required(),
      phone: joi.string().min(10).max(12).required(),
      gender: joi.string().valid(enumGender.Male, enumGender.Female).required(),
    })
    .with("password", "Cpassword")
    .with("email", "password"),
};
// ---------------------sign in valiidation----------------------------
export const signInvalidat = {
  body: joi
    .object({
      email: joi.string().email().required(),
      password: joi.string().min(5).required(),
    })
    .with("email", "password"),
};
// ----------------------- Update validatio -------------------------
export const Updatevalidation = {
  body: joi
    .object({
      name: joi.string().alphanum().min(3).max(10),
      phone: joi.string().min(10).max(12),
      gender: joi.string().valid(enumGender.Male, enumGender.Female),
    })
    .required(),
  Header: GeneralRoules.Headers,
};

// ----------------------- UpdatePassword validation ------------------
export const Update_PV = {
  body: joi
    .object({
      oldPassword: joi.string().min(5).required(),
      newPassword: joi.string().min(5).required(),
      CPassword: joi.string().valid(joi.ref("newPassword")).min(5).required(),
    })
    .required(),
  Header: GeneralRoules.Headers,
};

// ----------------------- freezeValidation  -------------------------
export const freeze_VU = {
  Header: GeneralRoules.Headers,
};

// ----------------------- share profile validation  ------------------
export const shareprofilevalidat = {
  params: GeneralRoules.id.required(),
};
