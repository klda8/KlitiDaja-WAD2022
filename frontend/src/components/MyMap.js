import React, { useState, useRef } from 'react';
//map
import { MapContainer, TileLayer } from 'react-leaflet'
import "leaflet/dist/leaflet.css";

function MyMap() {

  const [center, setCenter] = useState({
      lat: 52.520008,
      lng: 13.404954
  });
  const ZOOM_LEVEL = 10;
  const mapRef = useRef();

  return (
    <div className="App">
  	  <MapContainer center={center} zoom = {ZOOM_LEVEL} ref = {mapRef}>
            <TileLayer 
            url = 'https://api.maptiler.com/maps/basic-v2/256/{z}/{x}/{y}.png?key=BLG84PcrG6bD4OIBe9TF'
            attribution= '<a href="https://www.maptiler.com/copyright/" target="_blank">&copy; MapTiler</a> <a href="https://www.openstreetmap.org/copyright" target="_blank">&copy; OpenStreetMap contributors</a>' 
            />
      </MapContainer>
    </div>
  );
}

export default MyMap;
