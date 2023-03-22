import { useEffect, useState } from "react";
import HeaderGuest from '../components/HeaderGuest';
// components
import MyMap from '../components/MyMap';
import LocationDetails from '../components/LocationDetails';

const Home = () => {
    const [locations, setLocations] = useState(null)

    useEffect(() => {
        const fetchLocations = async () => {
            const response = await fetch('/api/susLocs')
            const json = await response.json()

            if (response.ok) {
                setLocations(json)
            }
        }
        fetchLocations()
    }, [])


    return (
        <div className="home">
            <div>
                <HeaderGuest/>
            </div>
            <div className="locations">
                {locations && locations.map((location) => (
                    <LocationDetails key={location._id} location={location} />
                ))}
            </div>
            <div className="map-component">
                <MyMap />
            </div>
            

        </div>
    )

}

export default Home;