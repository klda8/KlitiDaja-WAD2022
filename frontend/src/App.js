import { BrowserRouter, Routes, Route } from 'react-router-dom'

//pages and components
import Home from './pages/Home';
import Login from './pages/Login';
import Add from './pages/Add';
import Update from './pages/Update';
import HomeG from './pages/HomeG';

function App() {

  return (
    <div className="App">
      <BrowserRouter>

        <div className='pages'>
          <Routes>
            <Route
              path="/login"
              element={<Login />}
            />
            <Route
              path="/"
              element={<Home />}
            />
            <Route
              path="/g"
              element={<HomeG />}
            />
            <Route
              path="/add"
              element={<Add />}
            />
            <Route
              path="/update"
              element={<Update />}
            />
          </Routes>
        </div>

      </BrowserRouter>
    </div>
  );
}

export default App;
