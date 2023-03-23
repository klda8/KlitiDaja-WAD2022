import { useEffect } from "react";
import Header from '../components/Header';

import { useLocationContext } from "../hooks/useLocationContext";


// components
import MyMap from '../components/MyMap';
import LocationDetails from '../components/LocationDetails';

const Home = () => {
    //const [locations, setLocations] = useState(null)
    const { locations, dispatch } = useLocationContext()

    useEffect(() => {
        const fetchLocations = async () => {
            const response = await fetch('/api/susLocs')
            const json = await response.json()

            if (response.ok) {
                //setLocations(json)
                dispatch({ type: 'SET_LOCATIONS', payload: json })
            }
        }
        fetchLocations()
    }, [])


    return (
        <div className="home">
            <div>
                <Header />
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