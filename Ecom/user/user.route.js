import express from "express";
import {
  deleteOwnAccount,
  editUserInfo,
  loginUser,
  registerUser,
} from "./user.service.js";
//import { isUser } from "../Product/checkSeller.js";

const userRoute = express.Router();

//todo: REGISTER USER
userRoute.post("/user/register", registerUser);

//todo: LOGIN USER
// if your req has body, then it cannot be get request
userRoute.post("/user/login", loginUser);

//TODO: Edit User
//edit pass,location,gender,names
userRoute.put("/user/edit" ,editUserInfo);

//TODO: delete own account
userRoute.delete("/user/delete/account", deleteOwnAccount);

export default userRoute;
