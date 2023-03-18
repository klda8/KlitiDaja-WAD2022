const express = require('express')
const router = express.Router()


// GET all Locs
router.get('/' , (req, res) => {
    res.json({msg: 'GET all locs'})

})

// GET one loc
router.get('/:id' , (req, res) => {
    res.json({msg: 'GET one loc'})

})

// POST new loc
router.post('/' , async (req, res) => {
    const {name, cordX, cordY, street, houseNr, PLZ, city} = req.body

try{
    const location = await Location.create({name, cordX, cordY, street, houseNr, PLZ, city})
    res.status(200).json(location)
}catch(error){
    res.status(400).json({error: error.message})
}
})

// DELETE a loc
router.delete('/:id' , (req, res) => {
    res.json({msg: 'DELETE a loc'})

})

// UPDATE a loc
router.patch('/:id' , (req, res) => {
    res.json({msg: 'UPDATE a loc'})

})


module.exports = router
