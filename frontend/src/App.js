import {BrowserRouter , Routes, Route} from 'react-router-dom'
import React, { useState, useRef } from 'react';

//pages and components
import Home from './pages/Home';
import Login from './pages/Login';
import Add from './pages/Add';
import Update from './pages/Update';
import HomeG from './pages/HomeG';
import Header from './components/Header';

function App() {

  {/*
  const [center, setCenter] = useState({
      lat: 52.520008,
      lng: 13.404954
  });
  const ZOOM_LEVEL = 10;
  const mapRef = useRef();


  <Header/>
  */}

  return (
    <div className="App">
      <BrowserRouter>
      
      <div className='pages'>
      <Routes>
      <Route
        path="/login"
        element={<Login/>}
        />
        <Route
        path="/"
        element={<Home/>}
        />
        <Route
        path="/g"
        element={<HomeG/>}
        />
        <Route
        path="/add"
        element={<Add/>}
        />
        <Route
        path="/update"
        element={<Update/>}
        />
      </Routes>
      </div>

      </BrowserRouter>
    </div>
  );
}

export default App;
