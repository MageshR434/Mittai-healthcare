import { useState } from "react";
import axios from "axios";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [data, setData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value
        });
    };

    const login = async () => {

        try {

            const res = await axios.post(
                "http://localhost:5000/login",
                data
            );

            alert(res.data.message);

            if (res.data.message === "Login successful") {

                localStorage.setItem(
                    "user",
                    JSON.stringify(res.data.user)
                );

                navigate("/dashboard");

            }

        } catch (error) {

            console.log(error);

            alert("Login failed");

        }

    };

    return (

        <div className="login-container">

            <div className="login-box">

                <h2>Login</h2>

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                />

                <button onClick={login}>
                    Login
                </button>

                <Link to="/">Create Account</Link>

            </div>

        </div>
    );
}

export default Login;