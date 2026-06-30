import React, { useState, useEffect } from "react";
import "./../../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function Api() {
  const [user, setUser] = useState([]);
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [pin, setPin] = useState("");
  const [btn, setBtn] = useState('Create')
  const getData = async () => {

    try {
      const data = await fetch("https://jsonplaceholder.typicode.com/users");
      // Console log statement returns promise so it has to be resolved using handlers that is async and await and data will be converted into json format to make it readable
      // console.log(data);
      const response = await data.json();
      console.log(response);
      setUser(response);
    }
     catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const getId = async (id) => {
    const data = await fetch(
      `https://jsonplaceholder.typicode.com/users/${id}`
    );
    let response = await data.json();
    console.log(response);
    setId(response.id);
    console.log(id);
  };

  const deleteData = async () => {
    try {
      const data = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`,
        {
          method: "DELETE",
        }
      );
      let response = await data.json();
      console.log(response);
      console.log(`the deleted id is ${id}`);
    } 
    catch (error) {
      console.log(error);
    }
  };

  const postData = async () => {
    try {
      const data = await fetch("https://jsonplaceholder.typicode.com/users", {
        method: "POST", 
        body: JSON.stringify({
          name: name, 
          email: email, 
          address: {
            city: city, 
              zipcode: pin
          }
        }), 
        headers: {
        "Content-Type": "application/json"
        }
      })
      let response = await data.json()
      console.log(response);
      setName('')
      setCity('')
      setPin('')
      setEmail('')
    } 
    catch (error) {
      console.log(error);
    }
  }


  const getSingleData = async (id) => {
    try {
      const data = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      let response = await data.json()
      console.log(response);
      setId(response.id)
      setName(response.name)
      setEmail(response.email)
      setCity(response.address.city)
      setPin(response.address.zipcode)
      setBtn("Update")
    } 
    catch (error) {
      console.log(error);
    }
  }

  const putData = async () => {
    const data = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "PUT", 
      body: JSON.stringify({
        name: name, 
        email: email, 
        address: {
          city: city, 
          zipcode: pin
        }
      }),
      headers: {
        "Content-Type": "application/json"
      }
    })
    let response = await data.json()
    console.log(response);
    setName('')
    setCity('')
    setPin('')
    setEmail('')
    setBtn('Create')
  }

  return (
    <>
      <table className="table table-bordered text-center">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>City</th>
            <th>Pin</th>
            <th>Action</th>
            
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>
              <input type="text" className="w-75 h-25" hidden/>
            </td>
            <td>
              <input type="text" className="w-75 h-25" value={name} onChange={(e) => setName(e.target.value)} />
            </td>
            <td>
              <input type="email" className="w-75 h-25" value={email} onChange={(e) => setEmail(e.target.value)} />
            </td>
            <td>
              <input type="text" className="w-75 h-25" value={city} onChange={(e) => setCity(e.target.value)} />
            </td>
            <td>
              <input type="text" className="w-75 h-25" value={pin} onChange={(e) => setPin(e.target.value)} />
            </td>
            <td>
              <button className="btn btn-success" onClick={btn === "Create" ? postData : putData}>{btn}</button>
            </td>
          </tr>
        </tbody>
        {user.map((value) => {
          return (
            <tbody  key={value.id}>
              <tr>
                <td >{value.id}</td>
                <td>{value.name}</td>
                <td>{value.email}</td>
                <td>{value.address.city}</td>
                <td>{value.address.zipcode}</td>
                <td>
                  <button className="btn btn-primary" onClick={() => {getSingleData(value.id)}}>Edit</button>
                  <button
                    className="btn  btn-danger"
                    onClick={() => getId(value.id)}
                    data-bs-toggle="modal"
                    data-bs-target="#exampleModal"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          );
        })}
      </table>

      <div
        className="modal fade"
        id="exampleModal"
kj        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="exampleModalLabel">
                DELETE DATA?
              </h1>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              Are you sure you want to delete the data
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-success"
                data-bs-dismiss="modal"
                onClick={deleteData}
              >
                OK
              </button>
              <button
                type="button"
                className="btn btn-danger"
                data-bs-dismiss="modal"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Api;
