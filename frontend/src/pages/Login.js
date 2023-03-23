import { useState } from "react"
import HeaderLogin from '../components/HeaderLogin';
import axios from 'axios'
import { Link, useNavigate } from "react-router-dom"

const Login = () => {

    const history = useNavigate();

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post("http://localhost:3000/api/user", {
                username, password
            })
                .then(res => {
                    if (res.data == "exist") {
                        if (username === "admina") {
                            history("/")
                        }
                        else if (username === "guest") {
                            history("/g")
                        }
                    }
                    else if (res.data == "notexist") {
                        alert("User does not exist")
                    }
                })
                .catch(e => {
                    alert("Wrong Login Data!")
                    console.log(e);
                })

        }
        catch (e) {
            console.log(e)
        }

        console.log(username, password)
    }

    return (

        <form classname="login" onSubmit={handleSubmit} action="POST">

            <div>
                <HeaderLogin />
            </div>
            <h3>Login</h3>
            <label>Username: </label>
            <input
                type="username"
                onChange={(e) => setUsername(e.target.value)}
                value={username}
                required
            >
            </input>

            <label>Password: </label>
            <input
                type="password"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                required
            >
            </input>

            <button>
                Log in
            </button>


        </form>
    )
}

export default Login

{/* <Link to="/">Log in</Link> */ }