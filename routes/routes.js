const express = require('express')
const route = express.Router()
const authControllers = require('../controllers/authControllers')

route.post('/register', authControllers.registerUser)

module.exports = route
