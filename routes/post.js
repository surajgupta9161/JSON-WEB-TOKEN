const express = require('express')
const route = express.Router()
const jwt = require('jsonwebtoken')
const userModel = require('../models/user')

route.post('/post', async (req, res) => {
  //   const { image, title } = req.body
  const userToken = req.cookies.userToken
  if (!userToken) {
    return res.status(401).json({ message: 'Token Does not exist' })
  }
  try {
    const decode = jwt.verify(userToken, process.env.JWT_SECRET)
    console.log('User', decode)
    console.log('Token', userToken)
    const user = await userModel.findById(decode.id)
    console.log(user)
    res.status(200).json({ message: 'Post Created' })
  } catch (error) {
    return res.status(401).json({ message: 'Unauthorized User' })
  }
})

module.exports = route
