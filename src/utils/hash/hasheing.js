import bcrypt from "bcrypt"





export const Hash= async (password,SOLD_NUMBER)=>{
   return  bcrypt.hashSync(password,SOLD_NUMBER)
} 