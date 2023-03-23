import { useEffect, useState } from "react";
import HeaderUpdate from '../components/HeaderUpdate';

import { useLocationContext } from "../hooks/useLocationContext";


const Update = ({ location }) => {

    const { dispatch } = useLocationContext()

    const [name, setName] = useState(location?.name ?? "");
    const [street, setStreet] = useState(location?.street ?? "");
    const [houseNr, setHouseNr] = useState(location?.houseNr ?? "");
    const [PLZ, setPLZ] = useState(location?.PLZ ?? "");
    const [city, setCity] = useState(location?.city ?? "");


    useEffect(() => {
        const fetchLocations = async () => {
            const response = await fetch('/api/susLocs/' + location._id)
            const json = await response.json()

            if (response.ok) {
                dispatch({ type: 'SET_LOCATIONS', payload: json })
            }
        }
        fetchLocations()
    }, [])


    const handleClick = async () => {
        const response = await fetch('/api/susLocs/' + location._id, {
            method: 'PATCH',
            body: JSON.stringify({
                name,
                street,
                houseNr,
                PLZ,
                city
            }),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        const json = await response.json()

        if (response.ok) {
            dispatch({ type: 'UPDATE_LOCATION', payload: json })
        }
    }


    return (
        <div className="home">
            <div>
                <HeaderUpdate />
            </div>
            <div className="locations">

                <form classname="add" >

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

                    <button onClick={handleClick}>Update </button>

                </form>

            </div>



        </div>
    )

}

export default Update;