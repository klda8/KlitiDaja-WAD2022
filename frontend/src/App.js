import {BrowserRouter , Routes, Route} from 'react-router-dom'
import React, { useState, useRef } from 'react';

//pages and components
import Home from './pages/Home';
import Header from './components/Header';

function App() {

  {/*
  const [center, setCenter] = useState({
      lat: 52.520008,
      lng: 13.404954
  });
  const ZOOM_LEVEL = 10;
  const mapRef = useRef();
  */}

  return (
    <div className="App">
      <BrowserRouter>
      <Header/>
      <div className='pages'>
      <Routes>
        <Route
        path="/"
        element={<Home/>}
        />
      </Routes>
      </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
