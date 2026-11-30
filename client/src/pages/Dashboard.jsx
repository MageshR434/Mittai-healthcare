import React from "react";
import { useNavigate } from "react-router-dom";
import "./Dashbord.css";

function Dashboard() {

    const navigate = useNavigate();

    const handleLogout = () => {
        navigate("/login");
    };

    return (

        <div className="dashboard">

            <header className="dash-header">
                <h2>Patient Management System</h2>

                <button onClick={handleLogout}>
                    Logout
                </button>
            </header>

            <div className="welcome">
                <h1>Welcome to Dashboard</h1>
                <p>Manage your patients and billing details easily.</p>
            </div>

            <div className="dashboard-cards">

                <div className="dash-card">
                    <h3>Total Patients</h3>
                    <h1>100</h1>
                </div>

                <div className="dash-card">
                    <h3>Recently Added Patients</h3>
                    <h1>20</h1>
                </div>

                <div className="dash-card">
                    <h3>Total Bills</h3>
                    <h1>40</h1>
                </div>

                <div className="dash-card">
                    <h3>Total Paid Amount</h3>
                    <h1>₹ 20000</h1>
                </div>

                <div className="dash-card">
                    <h3>Total Pending Amount</h3>
                    <h1>₹ 10000</h1>
                </div>

            </div>

            <div className="dashboard-buttons">

                <button onClick={() => navigate("/Patient")}>
                    Patient Management
                </button>

                <button onClick={() => navigate("/billing")}>
                    Billing
                </button>

            </div>

        </div>

    );
}

export default Dashboard;