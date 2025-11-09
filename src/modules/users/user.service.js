import Usermodel from "../../DB/models/user.model.js";
import { ENCRYPT,asynchandeler,COMPARE, Hash,eventEmitter, GeneratToken, VERIFY  } from "../../utils/index.js";

// ----------------------- signUp ------------------------------
export const signUp = asynchandeler(async (req, res, next) => {
  const { name, email, phone, password, Cpassword, gender, role } = req.body;
  // check email
  if (await Usermodel.findOne({ email })) {
    return next(new Error("this email is already exist", { cause: 400 }));
  }
  // hash password
  const hash =await Hash(password,8)
  // encryption phone 
  const encphone =(await ENCRYPT({phone,KEY_PHONE:process.env.KEY_PHONE})).toString();
  // send email
  eventEmitter.emit("sendemail", { email });
  // Creat Email 
  const user = await Usermodel.create({
    name,
    email,
    phone: encphone,
    password: hash,
    gender,
    role,
  });
  return res.status(200).json({ msg: "done", user });
});
// ----------------------- Confirmed ----------------------------
export const Confirmed = asynchandeler(async (req, res) => {
  const { token } = req.params;
  if (!token) {
    return next(new Error("i nead token", { cause: 400 }));
  }
  const decoder =await  VERIFY({token:token,SEGNETURE: process.env.SENDEMAIL_TOKEN})
  if (!decoder?.email) {
    return next(new Error("soory i cant find this email", { cause: 400 }));
  }
  const user = await Usermodel.findOneAndUpdate(
    { email: decoder.email, confirmed: false },
    { confirmed: true }
  );
  if (!user) {
    return next(
      new Error("soory i cant find this email exist", { cause: 400 })
    );
  }
  res.status(200).json({ msg: "Email is Confirmed" });
}); 
// ----------------------- signIn -------------------------------
export const signIn = asynchandeler(async (req, res, next) => {
  const { email, password } = req.body;
  // check if email exist or no 
  const user = await Usermodel.findOne({ email, confirmed: true });
  if (!user) {
    return next(new Error("sorry email is not exist or not confirmed", { cause: 400 }));
  }
  // check on password match
  const compar =await COMPARE(password,user.password)
  if (!compar) {
    return next(new Error("soory password not true ", { cause: 400 }));
  }
  // generate  token 
  const token = await GeneratToken({
    payload:{email,id:user._id},
    SEGNETURE:user.role == "user" ? process.env.USER_TOKEN : process.env.ADMIN_TOKEN,
    expiren: { expiresIn: "3h" }

  });
  if (!token) {
    return next(new Error("there is wrong in token", { cause: 400 }));
  }
  res.status(200).json({ msg: "done", token });
}); 
// ----------------------- Getprofile ----------------------------
export const getprofile = asynchandeler(async (req, res, next) => {
  res.status(200).json({ msg: "done", user:req.user });
});
// ----------------------- shareprofie ----------------------------
export const shareprofil = asynchandeler(async (req, res, next) => {
  const user = await Usermodel.findById(req.params.id).select ("name email gender")
    user?  res.status(200).json({ msg: "done", user }):  res.status(400).json({ msg: "user not found"})
});
// ----------------------- Update user ---------------------------
export const Update = asynchandeler(async (req, res, next) => {

  if(req.body.phone){
    req.body.phone= await ENCRYPT(req.body.phone,process.env.KEY_PHONE)
  }
  const userUpdat = await Usermodel.findByIdAndUpdate(req.user._id,req.body,{new:true})
  res.status(200).json({ msg: "done", user: userUpdat});
});
// ----------------------- Update password ---------------------------
export const updatePassword = asynchandeler(async (req, res, next) => {
  const {oldPassword,newPassword} =req.body
  
  if(!await COMPARE(oldPassword,req.user.password)){
   return next(new Error("password not match",{cause:400}))
  }
  const hashe = await Hash(newPassword,8)
  const user = await Usermodel.findByIdAndUpdate(req.user._id,{password:hashe,passwordChangedAT:Date.now()},{new:true})
  res.status(200).json({ msg: "done", user: user});
});
// ----------------------- Freeze user()soft Delete ---------------------------
export const freezeUser = asynchandeler(async (req, res, next) => {
 
  const user = await Usermodel.findByIdAndUpdate(req.user._id,{freezeAcount:true},{new:true})
  res.status(200).json({ msg: "User is deleated"});
});
 