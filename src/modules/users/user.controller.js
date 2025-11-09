import { Router } from "express";
import { Confirmed, freezeUser, getprofile, shareprofil, signIn, signUp, Update, updatePassword } from "./user.service.js";
import Authentcated, { Authorization, roles } from "../../middleware/auth.js";
import { validation } from "../../middleware/validation.js";
import { freeze_VU, shareprofilevalidat, signInvalidat, signUpvalidat, Update_PV, Updatevalidation } from "./user.schema.js";
const userRouter = Router();

userRouter.post("/signUp", validation(signUpvalidat), signUp);
userRouter.get("/confirmed/:token", Confirmed);
userRouter.post("/signIn",validation(signInvalidat), signIn);
userRouter.patch("/Update",validation(Updatevalidation),Authentcated ,Update);
userRouter.patch("/UpdatePassword",validation(Update_PV),Authentcated ,updatePassword);
userRouter.delete("/freeze",validation(freeze_VU),Authentcated ,freezeUser);
userRouter.get("/shareprofile/:id",validation(shareprofilevalidat),shareprofil);


userRouter.get(   
  "/getprofil",
  Authentcated,
  Authorization(Object.values(roles)),
  getprofile
);

export default userRouter;
