
import CryptoJS from "crypto-js";
 

export const ENCRYPT=async ({key,KEY_PHONE= process.env.KEY_PHONE})=>{
   return  CryptoJS.AES.encrypt(key,KEY_PHONE).toString()
}