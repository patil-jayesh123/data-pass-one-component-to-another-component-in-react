import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Form from "./component/Form";
import Data from "./component/Data";
import Navbar from "./component/Navbar";

const App = () => {
  // const [formdata, setformdata]=useState({
  //   name:"",
  //   email:"",
  //   phone:""
  // })formdata={formdata} setformdata={setformdata}  //  formdata={formdata}

  return (
    <div>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Form />} />
          <Route path="/data" element={<Data />} />
        </Routes>
      </Router>
    </div>
  );
};

export default App;
