import express from "express";
import user from "../models/user.js";

export const userLogin = async(req , res)=>{
  try{
    const {email, password} = req.body;
    const userData = await user.findOne({email:email.toLowerCase()});
    if(!user){
      return res.status(404).json({message:"User not found"});
    }
    const isMatch = bcrypt.compare(password, userData.password);
    if(!isMatch){
      return res.status(400).json({"Invalid password"});
    }

    const token = jwt.sign()
  }
}