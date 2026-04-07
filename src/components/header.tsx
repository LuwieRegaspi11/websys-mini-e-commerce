import { useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"

function Header() {
    const navigate = useNavigate()
    const { username } = useParams()
    const isLoggedIn = username && username.trim() !== ""

    const handleLogout = () => {
        navigate("/")
    }

    const handleLogin = () => {
        navigate("/")
    }

    return (
        <div className="header">
            <div className="logo">
                <div>
                    <i className="fa-solid fa-book"></i>
                </div>
                <div>
                    <h1>Mini E-Commerce</h1>
                    <p className="subtitle">Anime Books & Manga Store</p>
                </div>
            </div>
            <div>
                {isLoggedIn ? (
                    <>
                        <div className="user-info">
                            <p>Welcome, {username}!</p>
                            <button className="btn-header" onClick={() => handleLogout()}>
                                <i className="fa-solid fa-right-from-bracket"></i> Logout
                            </button>
                        </div>
                    </>
                ) : (
                    <>
                        <button className="btn-header" onClick={() => handleLogin()}>
                            <i className="fa-solid fa-user-plus"></i> Login
                        </button>
                    </>
                )}
            </div>
        </div>
    )
}

export default Header