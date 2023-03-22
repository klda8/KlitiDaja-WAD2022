import { Link } from "react-router-dom"

const HeaderGuest = () => {

    return (
        <header>
            <div className="container">
                <Link to="/g">
                    <h1>Berlin EV Charging Stations</h1>
                </Link>
                <nav>
                    <div>
                        <Link to="/login">Logout</Link>
                    </div>
                </nav>
            </div>
        </header>
    )
}

export default HeaderGuest;