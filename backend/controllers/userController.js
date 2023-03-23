const mongoose = require('mongoose')
const User = require('../models/UserModel')
const jwt = require('jsonwebtoken')


const createToken = (_id) => {
    return jwt.sign({ _id }, 'klitidaja')
}

// login user
const loginUser = async (req, res) => {

    const { username, password } = req.body

    if (!username || !password) {
        throw Error('Fields must be filled!')
    }

    try {
        const userExists = User.findOne({ username, password })

        if (!userExists) {
            throw Error('Incorrect username or password')
        }

        const usernameMatch = username === userExists.username
        const passwordMatch = password === userExists.password

        if (!usernameMatch || !passwordMatch) {
            throw Error('Incorrect username or password')
        }

        // auskomentieren wenn du einen neuen user in der datenbank hinterlegen wills
        // const user = await User.create({ username, password}) 

        const token = createToken(user._id)

        res.status(200).json({ user, token })
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}


// get all users
const getUsers = async (req, res) => {
    const users = await User.find({}).sort({ createdAt: -1 })
    res.status(200).json(users)
}

//delete a user
const deleteUser = async (req, res) => {
    const { id } = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: 'This user does not exist' })
    }
    const user = await User.findOneAndDelete({ _id: id })

    if (!user) {
        return res.status(400).json({})
    }
    res.status(200).json(user)
}


module.exports = { loginUser, getUsers, deleteUser }