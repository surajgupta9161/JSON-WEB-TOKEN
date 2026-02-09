const express = require('express')
const app = express()
const dotenv = require('dotenv')
dotenv.config()
const cookieParser = require('cookie-parser')
const authRoute = require('../routes/routes')
const postRoute = require('../routes/post')
app.use(cookieParser())
app.use(express.json())
app.use('/api/auth', authRoute)
app.use('/api/auth', postRoute)

module.exports = app
