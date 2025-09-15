import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useState } from 'react';
import axios from "axios";
const Insert=()=>{
    const [input, setInput] = useState({});
      const apiUrl = import.meta.env.VITE_API_URL ;
    const handleInput=(e)=>{
      let name=e.target.name;
      let value=e.target.value;
      setInput(values=>({...values, [name]:value}));
      console.log(input);
   }

   const handleSubmit=async(e)=>{
    e.preventDefault();
    const response = await axios.post(`${apiUrl}/doctor/doctorsave`, input);
    console.log(response);
    alert("Doctor Data Save!")
   }

    return(
        <>
        <h1> Insert Doctor Detail</h1>
         <Form style={{width:"500px", margin:"auto"}}>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Enter Doctor Name</Form.Label>
        <Form.Control type="text" name="name"  onChange={handleInput} />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Select Speciality</Form.Label>
        <Form.Select aria-label="Default select example" name="speciality" onChange={handleInput}>
      <option>Select Specialization</option>
      <option value="Cardiologist">Cardiologist</option>
      <option value="Dermatology">Dermatology</option>
      <option value="Neurologist">Neurologist</option>
      <option value="ENT">ENT</option>
       <option value="Ophthalmologist">Ophthalmologist</option>
    </Form.Select>
      </Form.Group>
       <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Enter Address</Form.Label>
        <Form.Control type="text" name="address" onChange={handleInput}  />
      </Form.Group>
       <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Enter Contact Number</Form.Label>
        <Form.Control type="text" name="contact" onChange={handleInput} />
      </Form.Group>
       <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Enter Email</Form.Label>
        <Form.Control type="email" name="email" onChange={handleInput}  />
      </Form.Group>
      <Button variant="primary" type="submit" onClick={handleSubmit}>
        Submit
      </Button>
    </Form>
        </>
    )
}
export default Insert;