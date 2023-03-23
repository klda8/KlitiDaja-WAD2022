const Location = require('../models/LocationModel')
const mongoose = require('mongoose')

const axios = require('axios')

//get all susLocs
const getLocations = async (req, res) => {
    const locations = await Location.find({}).sort({ createdAt: -1 })

    res.status(200).json(locations)
}

//get a single susLoc
const getLocation = async (req, res) => {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: 'This location does not exist' })
    }

    const location = await Location.findById(id)

    if (!location) {
        return res.status(404).json({ error: 'No such location' })
    }

    res.status(200).json(location)
}


//creta e new susLoc
const createLoc = async (req, res) => {
    const { name, street, houseNr, PLZ, city } = req.body

    const response = await axios.get('https://nominatim.openstreetmap.org/search?format=json&limit=3&q=' + street + " " + houseNr + "," + PLZ + " " + city);
    const { lat, lon } = response.data[0];

    try {
        const location = await Location.create({ name, street, houseNr, PLZ, city, latitude: lat, longitude: lon }) //, latitude, longitude
        res.status(200).json({ location })//name, street, houseNr, PLZ, city
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}


//delete a susLoc

const deleteLoc = async (req, res) => {
    const { id } = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: 'This location does not exist' })
    }
    const location = await Location.findOneAndDelete({ _id: id })

    if (!location) {
        return res.status(400).json({})
    }
    res.status(200).json(location)
}

//update a susLoc 
const updateLocation = async (req, res) => {
    const { id } = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: 'This location does not exist' })
    }
    const location = await Location.findOneAndUpdate({ _id: id }, {
        ...req.body
    })

    if (!location) {
        return res.status(400).json({ error: 'This location does not exist' })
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