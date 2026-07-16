const express = require('express');
const viewController = require('../Controllers/viewsController');
const authController = require('../Controllers/authController')
const routes = express.Router();
const Subject = require('../Models/subjectModel')

routes.get('/', authController.isLoggedIn, viewController.overview);
routes.get('/signUp', viewController.signUp);
routes.get('/login', viewController.login);
routes.get('/signOut', authController.protect, authController.signOut);
routes.get('/dashboard', authController.protect, viewController.dashboard);
routes.get('/me', authController.protect, viewController.me)

module.exports = routes;