const LocationDetails = ({location}) => {

    return(
        <div className="location-details">
            <h4>{location.name}</h4>
            <p><strong>Address: </strong>{location.street} </p>
            <p><strong>Address: </strong>{location.street + " " + location.houseNr + " " + location.PLZ + " " + location.city} </p>
        </div>
    )
}

export default LocationDetails