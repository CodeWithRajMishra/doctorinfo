import axios from "axios";
import { useState, useEffect } from "react";
import Table from 'react-bootstrap/Table';

const Display = () => {
  const [mydata, setMydata] = useState([]);

  const apiUrl = import.meta.env.VITE_API_URL;

  const loadData = async () => {

    const response = await axios.get(`${apiUrl}/doctor/doctordisplay`);
    console.log(response.data);
    setMydata(response.data);
  }

  useEffect(() => {
    loadData();
  }, [])


  let sno=0;
  const ans = mydata.map((key) => {
    sno++
    return (
      <>
        <tr>
          <td>{sno}</td>
          <td>{key.doctorname}</td>
          <td>{key.speciality}</td>
          <td>{key.address}</td>
          <td>{key.contact}</td>
          <td>{key.email}</td>
        </tr>
      </>
    )
  })

  return (
    <>
      <h1> Display Doctor Detail</h1>
      <Table striped bordered hover>
      <thead>
        <tr>
          <th>#</th>
          <th>Doctor Name</th>
          <th>Speciality</th>
          <th>Address</th>
           <th>Contact</th>
            <th>Email</th>
        </tr>
      </thead>
      <tbody>
       {ans}
      </tbody>
      </Table>

    </>
  )
}

export default Display;