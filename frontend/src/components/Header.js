import { Link } from "react-router-dom"

const Header = () => {

    return (
        <header>
            <div className="container">
                <Link to="/">
                    <h1>Berlin EV Charging Stations</h1>
                </Link>
                <nav>
                    <div>
                        <Link to="/add"> Add Location</Link>
                        <Link to="/update">Update Location</Link>
                        <Link to="/login">Logout</Link>
                    </div>
                </nav>
            </div>
        </header>
    )
}

export default Header;