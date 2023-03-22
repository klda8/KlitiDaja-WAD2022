import { Link } from "react-router-dom"

const HeaderAdd = () => {

    return (
        <header>
            <div className="container">
                <Link to="/">
                    <h1>Berlin EV Charging Stations</h1>
                </Link>
                <nav>
                    <div>
                        <Link to="/update">Update Location</Link>
                        <Link to="/login">Logout</Link>
                    </div>
                </nav>
            </div>
        </header>
    )
}

export default HeaderAdd;