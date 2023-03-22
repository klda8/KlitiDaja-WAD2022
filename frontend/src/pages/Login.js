import { useState } from "react"
import HeaderLogin from '../components/HeaderLogin';
import { Link } from "react-router-dom"

const Login = () => {
    
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()

        console.log(username, password)
    }

    return (

        <form classname="login" onSubmit={handleSubmit}>

            <div>
                <HeaderLogin />
            </div>
            <h3>Login</h3>
            <label>Username: </label>
            <input
                type="username"
                placeholder="Username"
                onChange={(e) => setUsername(e.target.value)}
                value={username}
                required
            >
            </input>

            <label>Password: </label>
            <input
                type="password"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                required
            >
            </input>

            <button>
                <Link to="/">Log in</Link>
            </button>


        </form>
    )
}

export default Login

{/* <Link to="/">Log in</Link> */}