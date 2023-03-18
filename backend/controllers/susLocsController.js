const Location = require('../models/LocationModel')
const mongoose = require('mongoose')

//get all susLocs
const getLocations = async (req,res) => { 
    const locations = await Location.find({}).sort({createdAt: -1})

    res.status(200).json(locations)
 }

//get a single susLoc
const getLocation = async (req,res) => { 
    const { id } = req.params

    if(!mongoose.Types.ObjectId.isValid(id))
        { 
            return res.status(400).json({error: 'This location does not exist'})
        }

    const location = await Location.findById(id)

        if (!location){
            return res.status(404).json({error: 'No such location'})
        }
    
        res.status(200).json(location)
 }


//creta e new susLoc
const createLoc = async (req,res) => { const {name, cordX, cordY, street, houseNr, PLZ, city} = req.body

// add doc to db 
try{
    const location = await Location.create({name, cordX, cordY, street, houseNr, PLZ, city})
    res.status(200).json(location)
}catch(error){
    res.status(400).json({error: error.message})
}
}


//delete a susLoc

const deleteLoc = async (req, res) => {
    const {id} = req.params 
    if(!mongoose.Types.ObjectId.isValid(id))
    { 
        return res.status(400).json({error: 'This location does not exist'})
    } 
    const location = await Location.findOneAndDelete({_id: id})

    if(!location) {
        return res.status(400).json({ })
    }
res.status(200).json(location)
}

//update a susLoc 

const updateLocation =  async (req, res) => {
    const {id} = req.params 
    if(!mongoose.Types.ObjectId.isValid(id))
    { 
        return res.status(400).json({error: 'This location does not exist'})
    } 
    const location = await Location.findOneAndUpdate({_id: id} , {
        ...req.body
    })

    if(!location) {
        return res.status(400).json({error: 'This location does not exist'})
     }

    res.status(200).json(location)
}

module.exports = {
    getLocations,
    getLocation,
    createLoc,
    deleteLoc,
    updateLocation
}