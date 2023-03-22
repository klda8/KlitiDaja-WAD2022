require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const susLocsRoutes = require('./routes/susLocs')
const userRoutes = require('./routes/user')

const app = express()

// middleware
app.use(express.json())

app.use((req, res, next) => {
    console.log(req.path, req.method)
    next()
})

// routes
app.use('/api/susLocs' , susLocsRoutes)
app.use('/api/user' , userRoutes)

// connect to DB
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    // listen for requests
    app.listen(4000, () =>{
    console.log('started DB & listening on port 4000')
})
})
.catch((error) => {
    console.log(error)
})


process.env