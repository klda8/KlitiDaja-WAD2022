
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
}, { timestamp: true})



/*
//save lat and long static method
sysLocsSchema.statics.saveLocation = async function(name, street, houseNr, PLZ , city) {

    const response = await axios.get('https://nominatim.openstreetmap.org/search?format=json&limit=3&q=' + city + "," + PLZ + "," + street + "," + houseNr);
    //const address = await response.json();
    const { lat, lon } = response.data[0];

    //let lati = lat;
   // let longi = lon;

    const geoLocation = await this.create({name , street, houseNr,  PLZ, city, lat, lon})

    //, lat, long

    return geoLocation;

    //name, street, houseNr, PLZ, city

}
*/

module.exports = mongoose.model('sysLocation', sysLocsSchema)

