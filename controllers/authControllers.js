const userModel = require('../models/user')
const jwt = require('jsonwebtoken')

const registerUser = async (req, res) => {
  const { name, email, password } = req.body

  const existEmail = await userModel.findOne({ email: email })
  if (existEmail) {
    return res.status(409).json({ message: 'User alredy exist' })
  }
  const user = await userModel.create({
    name,
    email,
    password
  })

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)

  res.cookie('userToken', token)

  res.status(201).json({ message: 'User created', user })
}

module.exports = {
  registerUser
}
