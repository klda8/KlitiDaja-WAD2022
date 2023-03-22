require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require("cors")
const susLocsRoutes = require('./routes/susLocs')
const userRoutes = require('./routes/user')
const { collection } = require('./models/UserModel')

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

// -----------------login-----------------------

app.use(cors())

app.get('/api/user/', cors(), (req, res)=> {


})

app.post('/api/user', async(req,res) => {
    const{username,password} = req.body

    try{
        const checkUsername = await collection.findOne({username:username})
        const checkPassword = await collection.findOne({password:password})

        if(checkUsername && checkPassword){
            res.json("exist")
        }
        else{
            res.json("notexist")
        }
    }
    catch(e){
        res.json("notexist")

    }
})


process.env