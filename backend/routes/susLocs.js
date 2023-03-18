const express = require('express')
const {
    createLoc,
    getLocations,
    getLocation,
    deleteLoc,
    updateLocation
} = require( '../controllers/susLocsController')

const router = express.Router()


// GET all Locs
router.get('/' , getLocations)

// GET one loc
router.get('/:id' , getLocation)

// POST new loc
router.post('/' , createLoc)

// DELETE a loc
router.delete('/:id' ,deleteLoc)


// UPDATE a loc
router.patch('/:id' , updateLocation)


module.exports = router
