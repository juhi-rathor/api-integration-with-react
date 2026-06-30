import React, { useEffect, useState } from "react";
import axios from "axios";
import "./../../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function Api3() {
  const [user, setUser] = useState([]);
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [pin, setPin] = useState("");
  const [btn, setBtn] = useState("Create");

  const getData = () => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        console.log(response.data);
        setUser(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    getData();
  }, []);

  const deleteData = (id) =>{
    axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
    .then((response) => {
        console.log(response.data);
        console.log(`The deleted is id ${id}`)
    })
    .catch((error) => {
        console.log(error);
    })
  }

  const getSingleData = async(id) =>{

    const data = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    const response = await data.json()
    console.log(response)
    setId(response.id)
    setName(response.name)
    setEmail(response.email)
    setCity(response.address.city)
    setPin(response.address.zipcode)
    setBtn("Update")
  }

  const putData = () =>{
    const updatedUser = {
      id: id,
      name: name,
      email: email,
      address: {
        city: city,
        zipcode: pin
      }
    }
    axios.put(`https://jsonplaceholder.typicode.com/users/${id}`, updatedUser)
    .then((res) => {
      console.log(res.data);
      console.log(updatedUser);
      console.log(`User with id ${id} has been updated`, res.data);
      setName("")
      setEmail("")
      setCity("")
      setPin("")
      setBtn("Create")
    })
    .catch((error) => {
      console.log(error);
    })
  }

  const postData = () =>{

    const newUser = {
      name: name,
      email: email,
      address: {
        city: city,
        zipcode: pin
      }
    }

    axios.post("https://jsonplaceholder.typicode.com/users", newUser)
    .then((res) => {
      console.log(res.data);
      console.log(newUser);
      setName("")
      setEmail("")
      setCity("")
      setPin("")
    })
    .catch((error) => {
      console.log(error);
    })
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
              <input type="text" className="w-75 h-25" hidden />
            </td>
            <td>
              <input
                type="text"
                className="w-75 h-25"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </td>
            <td>
              <input
                type="text"
                className="w-75 h-25"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </td>
            <td>
              <input
                type="text"
                className="w-75 h-25"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </td>
            <td>
              <input
                type="text"
                className="w-75 h-25"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
              />
            </td>
            <td>
              <button type="button" className="btn btn-success" onClick={btn === "Create" ? postData : putData}>
                {btn}
              </button>
            </td>
          </tr>
        </tbody>
        {user.map((value) => {
          return (
            <tbody key={value.id}>
              <tr>
                <td>{value.id}</td>
                <td>{value.name}</td>
                <td>{value.email}</td>
                <td>{value.address.city}</td>
                <td>{value.address.zipcode}</td>
                <td>
                  <button type="button" className="btn btn-primary" onClick={() => getSingleData(value.id)}>
                    Edit
                  </button>
                  | 
                  <button type="button" className="btn btn-danger" onClick={() => deleteData(value.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          );
        })}
      </table>
    </>
  );
}

export default Api3;
