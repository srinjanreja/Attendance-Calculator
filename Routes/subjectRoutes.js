const express = require('express');
const subjectController = require('../Controllers/subjectController')
const authController = require('../Controllers/authController')

const routes = express.Router();

routes
.route('/')
.get(authController.protect, subjectController.getAllSubjects)
.post(authController.protect, subjectController.addSubjects)

routes
.route('/:id')
.get(subjectController.getSubject)
.patch(subjectController.updateSubject)
.delete(subjectController.deleteSubject)


module.exports = routes;