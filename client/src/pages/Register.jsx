import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import "./Register.css";
import axios from "axios";

function Register() {

    const navigate = useNavigate();

    const [data, setData] = useState({
        username: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value
        });
    };

    const register = async () => {

        try {

            const res = await axios.post(
                "http://localhost:5000/register",
                data
            );

            alert(res.data.message);

            if (res.data.message === "Registration successful") {

                navigate("/login");

            }

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Registration failed"
            );

        }

    };

    return (
        <div className="register-container">

            <div className="register-box">

                <h2>Create Account</h2>

                <p className="register-subtitle">
                    Register your account
                </p>

                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    onChange={handleChange}
                />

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

                <button onClick={register}>
                    Register
                </button>

                <p className="register-link">
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </p>

            </div>

        </div>
    );
}

export default Register;