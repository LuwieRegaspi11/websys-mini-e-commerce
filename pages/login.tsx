import { useState } from "react"
import Header from "../components/header"
import { useNavigate } from "react-router-dom"

function Login() {
    const navigate = useNavigate()
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

    const handleLogin = () => {
        navigate(`/dashboard/${username}/${password}`)
    }

    return (
        <>
            <Header />
            <div className="login-container">
                <h1>Welcome Back</h1>
                <p>Sign in with your account</p>

                <div className="loginForm">
                    <label htmlFor="username">Username:</label>
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />

                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button className="btn-login" onClick={() => handleLogin()}>Login</button>
                </div>
            </div>
        </>
    )

}

export default Login