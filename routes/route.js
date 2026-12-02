const express=require('express')
const userController=require('../Controllers/userController')
const router=express.Router()

router.post('/signup',userController.userSignup)
router.post('/signin',userController.userSignIn)

module.exports=router