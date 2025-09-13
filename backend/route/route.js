const express=require('express');
const router=express.Router();
const appcontroller=require("../controller/controller");

router.post("/api/register",appcontroller.registerUser)
router.post("/api/login",appcontroller.loginUser)

module.exports=router