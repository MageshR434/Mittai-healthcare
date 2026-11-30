import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import "./Dashbord.css";

function Dashboard() {

    const navigate = useNavigate();

    const [section, setSection] = useState("dashboard");

    const [patients, setPatients] = useState(() =>
        JSON.parse(localStorage.getItem("patients") || "[]")
    );

    const [bills, setBills] = useState(() =>
        JSON.parse(localStorage.getItem("bills") || "[]")
    );

    const [form, setForm] = useState({
        id: "",
        name: "",
        age: "",
        gender: "",
        email: "",
        phone: "",
        address: "",
        treatment: "",
        fee: ""
    });

    const [selectedPatient, setSelectedPatient] = useState("");

    const [amount, setAmount] = useState("");

    const [editing, setEditing] = useState(null);

    // SAVE PATIENTS
    useEffect(() => {
        localStorage.setItem("patients", JSON.stringify(patients));
    }, [patients]);

    // SAVE BILLS
    useEffect(() => {
        localStorage.setItem("bills", JSON.stringify(bills));
    }, [bills]);

    // PATIENT INPUT
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // ADD / UPDATE PATIENT
    const savePatient = (e) => {

        e.preventDefault();

        if (Object.values(form).some(value => !String(value).trim())) {
            alert("Please fill all fields");
            return;
        }

        if (editing === null) {

            if (patients.some(p => p.id === form.id)) {
                alert("Patient ID already exists");
                return;
            }

            setPatients([...patients, form]);
            alert("Patient Added Successfully");

        } else {

            setPatients(patients.map((p, i) =>
                i === editing ? form : p
            ));

            setEditing(null);
            alert("Patient Updated Successfully");
        }

        setForm({
            id: "",
            name: "",
            age: "",
            gender: "",
            email: "",
            phone: "",
            address: "",
            treatment: "",
            fee: ""
        });
    };

    // EDIT PATIENT
    const editPatient = (index) => {
        setForm(patients[index]);
        setEditing(index);
        setSection("patients");
    };

    // DELETE PATIENT
    const deletePatient = (id) => {

        if (window.confirm("Delete this patient?")) {

            setPatients(patients.filter(p => p.id !== id));

            alert("Patient Deleted");
        }
    };

    // GENERATE BILL
    const generateBill = () => {

        const patient = patients.find(
            p => p.id === selectedPatient
        );

        if (!patient || !amount || Number(amount) <= 0) {
            alert("Select patient and enter valid amount");
            return;
        }

        const newBill = {
            billId: "BILL" + Date.now(),
            patientId: patient.id,
            name: patient.name,
            treatment: patient.treatment,
            amount: Number(amount),
            status: "Pending",
            date: new Date().toLocaleDateString()
        };

        setBills([...bills, newBill]);

        alert("Bill Generated Successfully");

        setAmount("");
        setSelectedPatient("");
    };

    // DEMO PAYMENT STATUS
    const markPaid = (billId) => {

        alert("Demo only: Real payment gateway verification is required.");

    };

    // LOGOUT
    const logout = () => {
        navigate("/login");
    };

    // TOTALS
    const totalPaid = bills
        .filter(b => b.status === "Paid")
        .reduce((sum, b) => sum + b.amount, 0);

    const totalPending = bills
        .filter(b => b.status === "Pending")
        .reduce((sum, b) => sum + b.amount, 0);

    const recentPatients = [...patients].reverse().slice(0, 5);

    return (

        <div className="app-layout">

            {/* SIDEBAR */}

            <aside className="sidebar">

                <h2>Patient Care</h2>

                <button onClick={() => setSection("dashboard")}>
                    Dashboard
                </button>

                <button onClick={() => setSection("patients")}>
                    Patient Management
                </button>

                <button onClick={() => setSection("billing")}>
                    Billing with QR
                </button>

                <button onClick={() => setSection("print")}>
                    Print Management
                </button>

            </aside>

            {/* MAIN */}

            <main className="main-content">

                <header className="topbar">

                    <h2>Patient Management System</h2>

                    <button className="logout" onClick={logout}>
                        Logout
                    </button>

                </header>

                {/* DASHBOARD */}

                {section === "dashboard" && (

                    <div>

                        <h1>Dashboard</h1>

                        <div className="stats">

                            <div className="stat-card">
                                <h3>Total Patients</h3>
                                <h1>{patients.length}</h1>
                            </div>

                            <div className="stat-card">
                                <h3>Recently Added Patients</h3>
                                <h1>{recentPatients.length}</h1>
                            </div>

                            <div className="stat-card">
                                <h3>Total Bills</h3>
                                <h1>{bills.length}</h1>
                            </div>

                            <div className="stat-card">
                                <h3>Total Paid Amount</h3>
                                <h1>₹{totalPaid}</h1>
                            </div>

                            <div className="stat-card">
                                <h3>Total Pending Amount</h3>
                                <h1>₹{totalPending}</h1>
                            </div>

                        </div>

                        <h2>Recently Added Patients</h2>

                        <table>

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Age</th>
                                    <th>Phone</th>
                                </tr>
                            </thead>

                            <tbody>

                                {recentPatients.map(p => (

                                    <tr key={p.id}>
                                        <td>{p.id}</td>
                                        <td>{p.name}</td>
                                        <td>{p.age}</td>
                                        <td>{p.phone}</td>
                                    </tr>

                                ))}

                                {recentPatients.length === 0 && (
                                    <tr>
                                        <td colSpan="4">No Patients Found</td>
                                    </tr>
                                )}

                            </tbody>

                        </table>

                    </div>

                )}

                {/* PATIENT MANAGEMENT */}

                {section === "patients" && (

                    <div>

                        <h1>Patient Management</h1>

                        <form className="patient-form" onSubmit={savePatient}>

                            <input name="id" placeholder="Patient ID"
                                value={form.id} onChange={handleChange}
                                disabled={editing !== null} required />

                            <input name="name" placeholder="Patient Name"
                                value={form.name} onChange={handleChange} required />

                            <input name="age" type="number" placeholder="Age"
                                value={form.age} onChange={handleChange} required />

                            <select name="gender" value={form.gender}
                                onChange={handleChange} required>
                                <option value="">Select Gender</option>
                                <option>Male</option>
                                <option>Female</option>
                                <option>Other</option>
                            </select>

                            <input name="email" type="email" placeholder="Email"
                                value={form.email} onChange={handleChange} required />

                            <input name="phone" placeholder="Phone Number"
                                value={form.phone} onChange={handleChange} required />

                            <input name="address" placeholder="Address"
                                value={form.address} onChange={handleChange} required />

                            <input name="treatment" placeholder="Treatment Details"
                                value={form.treatment} onChange={handleChange} required />

                            <input name="fee" type="number" placeholder="Consultation Fee"
                                value={form.fee} onChange={handleChange} required />

                            <button type="submit">
                                {editing !== null ? "Update Patient" : "Save Patient"}
                            </button>

                            {editing !== null && (
                                <button type="button" onClick={() => {
                                    setEditing(null);
                                    setForm({
                                        id: "", name: "", age: "", gender: "",
                                        email: "", phone: "", address: "",
                                        treatment: "", fee: ""
                                    });
                                }}>
                                    Cancel
                                </button>
                            )}

                        </form>

                        <h2>Patient Details</h2>

                        <table>

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Age</th>
                                    <th>Phone</th>
                                    <th>Treatment</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>

                                {patients.map((p, index) => (

                                    <tr key={p.id}>
                                        <td>{p.id}</td>
                                        <td>{p.name}</td>
                                        <td>{p.age}</td>
                                        <td>{p.phone}</td>
                                        <td>{p.treatment}</td>
                                        <td>
                                            <button onClick={() => editPatient(index)}>
                                                Edit
                                            </button>

                                            <button onClick={() => deletePatient(p.id)}>
                                                Delete
                                            </button>
                                        </td>
                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

                {/* BILLING */}

                {section === "billing" && (

                    <div>

                        <h1>Billing Management</h1>

                        <div className="bill-form">

                            <select value={selectedPatient}
                                onChange={e => {
                                    const id = e.target.value;
                                    setSelectedPatient(id);

                                    const p = patients.find(x => x.id === id);

                                    if (p) setAmount(p.fee);
                                }}>

                                <option value="">Select Patient</option>

                                {patients.map(p => (
                                    <option key={p.id} value={p.id}>
                                        {p.name} - {p.id}
                                    </option>
                                ))}

                            </select>

                            <input type="number"
                                placeholder="Enter Amount"
                                value={amount}
                                onChange={e => setAmount(e.target.value)} />

                            <button onClick={generateBill}>
                                Generate Bill
                            </button>

                        </div>

                        <h2>Generated Bills</h2>

                        {bills.map(b => (

                            <div className="bill-card" key={b.billId}>

                                <h2>Patient Bill</h2>

                                <p><b>Bill ID:</b> {b.billId}</p>
                                <p><b>Patient ID:</b> {b.patientId}</p>
                                <p><b>Patient Name:</b> {b.name}</p>
                                <p><b>Treatment:</b> {b.treatment}</p>
                                <p><b>Amount:</b> ₹{b.amount}</p>
                                <p><b>Status:</b> {b.status}</p>
                                <p><b>Date:</b> {b.date}</p>

                                <h3>Scan QR Code to Pay</h3>

                                <QRCodeSVG
                                    value={`upi://pay?pa=demo@upi&pn=PatientCare&am=${b.amount}&cu=INR`}
                                    size={160}
                                />

                                <p>QR is a demo payment display. Configure a verified merchant UPI ID for real payments.</p>

                                <button onClick={() => window.print()}>
                                    Print Bill
                                </button>

                                {b.status === "Pending" && (
                                    <button onClick={() => markPaid(b.billId)}>
                                        Pay Now
                                    </button>
                                )}

                            </div>

                        ))}

                        {bills.length === 0 && <p>No Bills Generated</p>}

                    </div>

                )}

                {/* PRINT MANAGEMENT */}

                {section === "print" && (

                    <div>

                        <h1>Print Management</h1>

                        <h2>Patient Details</h2>

                        <table>

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Age</th>
                                    <th>Gender</th>
                                    <th>Phone</th>
                                    <th>Treatment</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>

                                {patients.map(p => (

                                    <tr key={p.id}>
                                        <td>{p.id}</td>
                                        <td>{p.name}</td>
                                        <td>{p.age}</td>
                                        <td>{p.gender}</td>
                                        <td>{p.phone}</td>
                                        <td>{p.treatment}</td>
                                        <td>
                                            <button onClick={() => window.print()}>
                                                Print
                                            </button>
                                        </td>
                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </main>

        </div>

    );

}

export default Dashboard;