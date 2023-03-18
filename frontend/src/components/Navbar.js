import { Link } from "react-router-dom" 

const Navbar = () => {

    return(
        <header>
            <div className="container">
                <Link to="/">
                    <h1>Sustainable Locations</h1>
                </Link>
            </div>
        </header>
    )
}

export default Navbar;