const mongoose = require('mongoose')

const Schema = mongoose.Schema

const sysLocsSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    cordX: {
        type: String,
        required: true
    },
    cordY: {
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
    }
}, { timestamp: true})

module.exports = mongoose.model('sysLocation', sysLocsSchema)

