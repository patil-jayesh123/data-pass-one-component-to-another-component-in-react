import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Form = () => {

  const [formdata, setformdata] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const navigate = useNavigate();
  const dataHandler = (e) => {
    setformdata({ ...formdata, [e.target.name]: e.target.value });
  };

  const handlesubmit = async (e) => {
    e.preventDefault();
    navigate("/data", { state: formdata });
  };

  return (
    <div className="container mt-5" style={{ width: "400px" }}>
      <h2>Form</h2>
      <form onSubmit={(e) => handlesubmit(e)} method="POST">
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter your name"
            name="name"
            id="name"
            value={formdata.name}
            onChange={(e) => dataHandler(e)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            placeholder="Enter your email"
            name="email"
            id="email"
            value={formdata.email}
            onChange={(e) => dataHandler(e)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Mobile Number</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter your mobile number"
            name="phone"
            id="phone"
            value={formdata.phone}
            onChange={(e) => dataHandler(e)}
          />
        </div>

        <button type="submit" className="btn btn-primary ">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Form;
