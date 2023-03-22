import React, { useState, useRef, useEffect } from 'react';

//map
import { MapContainer, Marker, TileLayer, Popup, Icon, useMap, } from 'react-leaflet'


//marker
import "leaflet/dist/leaflet.css";
import L from 'leaflet';
import markerIcon from '../images/pin48.png'

const myIcon = L.icon({
  iconUrl: markerIcon,
  iconSize: [30, 30],
  iconAnchor: [15, 15],
});



function MyMap() {

  const [center, setCenter] = useState({
    lat: 52.520008,
    lng: 13.404954
  });
  const ZOOM_LEVEL = 10;
  const mapRef = useRef();
  const position = [52.523260, 13.476310]

  //------------------------------------------------------------

  const [locations, setLocations] = useState(null) //war useState(null)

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

  //------------------------------------------------------------

  return (
    <div className="App">
      <MapContainer center={center} zoom={ZOOM_LEVEL} ref={mapRef}>
        <TileLayer
          url='https://api.maptiler.com/maps/basic-v2/256/{z}/{x}/{y}.png?key=BLG84PcrG6bD4OIBe9TF'
          attribution='<a href="https://www.maptiler.com/copyright/" target="_blank">&copy; MapTiler</a> <a href="https://www.openstreetmap.org/copyright" target="_blank">&copy; OpenStreetMap contributors</a>'
        />
        {locations && locations.map((location) => (
          <Marker position={[location.latitude, location.longitude]} icon={myIcon}>
            <Popup>
              <strong>Address: </strong>{location.street + " " + location.houseNr + " " + location.PLZ + " " + location.city} 
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default MyMap;
