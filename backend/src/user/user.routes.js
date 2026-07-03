import {Router} from "express"
import { createUser, login,sendEmail,
     forgotPassword, verifyToken,
    changePassword,logout,getAllUsers,
    updateStatus
    } from "./user.controller.js";
import { AdminUserGuard, verifyTokenGuard,AdminGuard } from "../middleware/guard.middleware.js";
const userRouter=Router();

//signup ka url @POST /api/user/signup
userRouter.post("/signup",createUser);

//login ka url @POST /api/user/login
userRouter.post("/login",login);
//for logout
userRouter.get("/logout",logout);

userRouter.put("/status/:id",AdminGuard,updateStatus);

//for admin to get user data
userRouter.get("/get",AdminGuard,getAllUsers);

//login ka url @POST /api/user/login
userRouter.post("/send-mail",sendEmail);
//api for session
userRouter.get("/session",AdminUserGuard,(req,res)=>{
    return res.json(req.user);
});
//forgot password
userRouter.post("/forgot-password",forgotPassword);
//verifiy token
userRouter.post("/verify-token",verifyTokenGuard,verifyToken);
//verifiy change password
userRouter.put("/change-password",verifyTokenGuard,changePassword);

export default userRouter