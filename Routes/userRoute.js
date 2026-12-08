const express = require('express');
const userController = require('../Controllers/userController');
const recipeController = require('../Controllers/recipeController')
const jwtMiddleware=require('../Middlewares/jwtMiddleware')
const testimonyController = require('../Controllers/testimonyController')

const router = express.Router();

router.post('/signup', userController.userSignUp);
router.post('/signin', userController.userSignIn);
router.get('/popular', recipeController.popularRecipes);
router.get('/allrecipes',recipeController.allRecipes);
router.get('/recipe/:rid',jwtMiddleware,recipeController.getRecipeDetails)
router.post('/add-testimony', testimonyController.addTestimony);


module.exports = router;