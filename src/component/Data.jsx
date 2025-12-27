import React from "react";
import { useLocation } from "react-router-dom";
// import { data } from 'react-router-dom'

const Data = () => {
  const location = useLocation();

  const data = location.state;

  return (
    <div style={{padding:"10%"}}>
      <h1>data page</h1>
      {data ? (
        <>
          <p>
            <b>Name :</b> {data.name}
          </p>
          <p>
            <b>email :</b> {data.email}
          </p>
          <p>
            <b>phone :</b> {data.phone}
          </p>
        </>
      ) : (
        <h1>no data</h1>
      )}
    </div>
  );
};

export default Data;
