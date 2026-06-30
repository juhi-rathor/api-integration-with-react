import React, { useEffect, useState } from "react";
import "./../../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function Api2() {
  const [user, setUser] = useState([]);
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [pin, setPin] = useState("");
  const [btn, setBtn] = useState("Create");

  const getStudent = async () => {
    try {
      const data = await fetch("https://jsonplaceholder.typicode.com/users");
      console.log(data);
      const res = await data.json();
      console.log(res);
      setUser(res);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getStudent();
  }, []);

  const deleteStudent = async (id) => {
    const data = await fetch(
      `https://jsonplaceholder.typicode.com/users/${id}`,
      {
        method: "DELETE",
      },
    )
    const res = await data.json();
    console.log(res);
    console.log(`The delete id is ${id}`);
  };

  const addStudent = async () => {
    try {
      const data = await fetch("https://jsonplaceholder.typicode.com/users", {
        method: "POST",
        body: JSON.stringify({
          name: name,
          email: email,
          address: {
            city: city,
            zipcode: pin,
          },
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });
      let res = await data.json();
      console.log(res);
      setName("");
      setEmail("");
      setCity("");
      setPin("");
    } catch (error) {
      console.log(error);
    }
  };

  const getSingleData = async(id) => {
    try {
      const data = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      const res = await data.json()
      console.log(res)
      setId(res.id)
      setName(res.name)
      setEmail(res.email)
      setCity(res.address.city)
      setPin(res.address.zipcode)
      setBtn("Update")
    }
    catch (error) {
      console.log(error);
    }
  }

  const putData = async() => {
    try {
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
      const res = await data.json()
      console.log(res)
      setName("")
      setEmail("")
      setCity("")
      setPin("")
      setBtn("Create")
    }
    catch (error) {
      console.log(error);
    }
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
              <button
                className="btn btn-success"
                onClick={btn === "Create" ? addStudent : putData}
              >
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
                  <button className="btn btn-primary" onClick={() =>{getSingleData(value.id)} }>Edit</button>
                  <button
                    className="btn btn-danger"
                    onClick={() => deleteStudent(value.id)}
                  >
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

export default Api2;
