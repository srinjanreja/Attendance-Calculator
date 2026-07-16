const express = require('express');
const userController = require('../Controllers/UserController')
const authController = require('../Controllers/authController') 
const routes = express.Router();

routes.post('/signIn', authController.isLoggedIn, authController.signUp)
routes.post('/login', authController.logIn)
routes.get('/signOut', authController.protect, authController.signOut)
// routes.post('/forgotPassword', authController.forgotPassword)
routes.patch('/updateMe', authController.protect, authController.updateMe)
routes.patch('/updatePassword', authController.protect, authController.updatePassword)

routes
.route('/')
.get(userController.getAllUsers)
.post(userController.createUser)    

routes
.route('/:id')
.get(userController.getUsers)
.patch(userController.updateUser)
.delete(userController.deleteUser)



module.exports = routes