import bcrypt from "bcrypt"


export const COMPARE=async(password,hached)=>{ 
   return bcrypt.compareSync(password,hached);
}