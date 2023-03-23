
const mongoose = require('mongoose')

const axios = require('axios')

const Schema = mongoose.Schema

const sysLocsSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    street: {
        type: String,
        required: true
    },
    houseNr: {
        type: Number,
        required: true
    },
    PLZ: {
        type: Number,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    latitude: {
        type: Number
    },
    longitude: {
        type: Number
    }
}, { timestamp: true })

module.exports = mongoose.model('sysLocation', sysLocsSchema)

