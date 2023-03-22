const { useState } = require("react")

const LocationForm = () => {

    const [name, setName] = useState('')
    const [street, setStreet] = useState('')
    const [houseNr, setHouseNr] = useState('')
    const [PLZ, setPLZ] = useState('')
    const [city, setCity] = useState('')
    const [error, setError] = useState(null)

    const handleSubmit = async (e) => {
        e.preventDefault()

        const location = {name, street, houseNr, PLZ, city}

        const response = await fetch('/api/susLocs', {
            method: 'UPDATE',
            body: JSON.stringify(location),
            headers: {
                'Content-Type': 'application/json'
            }
        })
        const json = await response.json()

        if(!response.ok) {
            setError(json.error)
        }
        if(response.ok) {
            setName('')
            setStreet('')
            setHouseNr('')
            setPLZ('')
            setCity('')
            setError(null)
            console.log('new location added')
        }
    }

    return(
        <form classname="add" onSubmit={handleSubmit}>

            <h3>Update Location</h3>
            <label>Name: </label>
            <input
                type="text"
                onChange={(e) => setName(e.target.value)}
                value={name}
                required
            >
            </input>

            <label>Street: </label>
            <input
                type="text"
                onChange={(e) => setStreet(e.target.value)}
                value={street}
                required
            >
            </input>

            <label>House Number: </label>
            <input
                type="number"
                onChange={(e) => setHouseNr(e.target.value)}
                value={houseNr}
                required
            >
            </input>

            <label>PLZ: </label>
            <input
                type="number"
                onChange={(e) => setPLZ(e.target.value)}
                value={PLZ}
                required
            >
            </input>

            <label>City: </label>
            <input
                type="text"
                onChange={(e) => setCity(e.target.value)}
                value={city}
                required
            >
            </input>

            <button>
                Update
            </button>

        </form>
        
    )
}

export default LocationForm