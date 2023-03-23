const express = require('express')

const { loginUser } = require('../controllers/userController')
const { getUsers } = require('../controllers/userController')
const { deleteUser } = require('../controllers/userController')

const router = express.Router()

//login route
router.post('/login', loginUser)

// GET all users
router.get('/', getUsers)

// DELETE a user
router.delete('/:id', deleteUser)

module.exports = router