import { useLocationContext } from '../hooks/useLocationContext'

const LocationDetails = ({ location }) => {

    const { dispatch } = useLocationContext()

    const handleClick = async () => {
        const response = await fetch('/api/susLocs/' + location._id, {
            method: 'DELETE'
        })

        const json = await response.json()

        if (response.ok) {
            dispatch({ type: 'DELETE_LOCATION', payload: json })
        }
    }



    return (
        <div className="location-details">
            <h4>{location.name}</h4>
            <p><strong>Address: </strong>{location.street + " " + location.houseNr + " " + location.PLZ + " " + location.city} </p>
            <div>
                <button class="material-symbols-outlined" onClick={handleClick}>delete_forever</button>
            </div>

        </div>
    )
}

export default LocationDetails