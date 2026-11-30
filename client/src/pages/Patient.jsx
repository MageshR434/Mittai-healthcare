import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Patient.css";

function Patient() {

    const navigate = useNavigate();

    // GET PATIENTS FROM LOCAL STORAGE
    const [patients, setPatients] = useState(() => {
        return JSON.parse(localStorage.getItem("patients")) || [];
    });

    const [form, setForm] = useState({
        id: "",
        name: "",
        age: "",
        gender: "",
        email: "",
        phone: "",
        address: ""
    });

    const [editIndex, setEditIndex] = useState(null);

    // INPUT CHANGE
    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    // ADD / UPDATE PATIENT
    const handleSubmit = (e) => {

        e.preventDefault();

        if (
            !form.id ||
            !form.name ||
            !form.age ||
            !form.gender ||
            !form.email ||
            !form.phone ||
            !form.address
        ) {
            alert("Please fill all fields");
            return;
        }

        let updatedPatients;

        if (editIndex !== null) {

            updatedPatients = [...patients];

            updatedPatients[editIndex] = form;

            alert("Patient Updated Successfully");

        } else {

            const exists = patients.some(
                (patient) => patient.id === form.id
            );

            if (exists) {
                alert("Patient ID Already Exists");
                return;
            }

            updatedPatients = [...patients, form];

            alert("Patient Added Successfully");

        }

        setPatients(updatedPatients);

        localStorage.setItem(
            "patients",
            JSON.stringify(updatedPatients)
        );

        setForm({
            id: "",
            name: "",
            age: "",
            gender: "",
            email: "",
            phone: "",
            address: ""
        });

        setEditIndex(null);

    };

    // EDIT PATIENT
    const handleEdit = (index) => {

        setForm(patients[index]);

        setEditIndex(index);

    };

    // DELETE PATIENT
    const handleDelete = (index) => {

        if (window.confirm("Are you sure you want to delete?")) {

            const updatedPatients = patients.filter(
                (_, i) => i !== index
            );

            setPatients(updatedPatients);

            localStorage.setItem(
                "patients",
                JSON.stringify(updatedPatients)
            );

            alert("Patient Deleted Successfully");

        }

    };

    return (

        <div className="patients-page">

            <header className="patient-header">

                <h2>Patient Management</h2>

                <button onClick={() => navigate("/dashboard")}>
                    Back to Dashboard
                </button>

            </header>

            {/* PATIENT FORM */}

            <div className="patient-form-container">

                <h2>
                    {editIndex !== null
                        ? "Edit Patient"
                        : "Add New Patient"}
                </h2>

                <form onSubmit={handleSubmit}>

                    <div className="form-grid">

                        <input
                            type="text"
                            name="id"
                            placeholder="Patient ID"
                            value={form.id}
                            onChange={handleChange}
                            disabled={editIndex !== null}
                        />

                        <input
                            type="text"
                            name="name"
                            placeholder="Patient Name"
                            value={form.name}
                            onChange={handleChange}
                        />

                        <input
                            type="number"
                            name="age"
                            placeholder="Age"
                            value={form.age}
                            onChange={handleChange}
                        />

                        <select
                            name="gender"
                            value={form.gender}
                            onChange={handleChange}
                        >

                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>

                        </select>

                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={form.email}
                            onChange={handleChange}
                        />

                        <input
                            type="tel"
                            name="phone"
                            placeholder="Phone Number"
                            value={form.phone}
                            onChange={handleChange}
                        />

                    </div>

                    <textarea
                        name="address"
                        placeholder="Address"
                        value={form.address}
                        onChange={handleChange}
                    />

                    <button type="submit" className="save-btn">

                        {editIndex !== null
                            ? "Update Patient"
                            : "Save Patient"}

                    </button>

                </form>

            </div>

            {/* PATIENT TABLE */}

            <div className="patient-table-container">

                <h2>Patient Details</h2>

                <table>

                    <thead>

                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Gender</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Address</th>
                            <th>Action</th>
                        </tr>

                    </thead>

                    <tbody>

                        {patients.length > 0 ? (

                            patients.map((patient, index) => (

                                <tr key={patient.id}>

                                    <td>{patient.id}</td>
                                    <td>{patient.name}</td>
                                    <td>{patient.age}</td>
                                    <td>{patient.gender}</td>
                                    <td>{patient.email}</td>
                                    <td>{patient.phone}</td>
                                    <td>{patient.address}</td>

                                    <td>

                                        <button
                                            className="edit-btn"
                                            onClick={() => handleEdit(index)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() => handleDelete(index)}
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>
                                <td colSpan="8">
                                    No Patients Found
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default Patient;