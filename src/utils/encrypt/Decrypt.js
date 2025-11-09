
import CryptoJS from "crypto-js";
 

export const DCRYPT=async ({key,KEY_PHONE})=>{
   return  CryptoJS.AES.decrypt(key,KEY_PHONE).toString(CryptoJS.enc.Utf8)
}