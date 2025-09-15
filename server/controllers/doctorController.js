const DoctorModel = require("../models/doctorModel");


const doctorSave = async (req, res) => {
    const { name, speciality, address, contact, email } = req.body;

    const Doctor = await DoctorModel.create({
        doctorname: name,
        speciality: speciality,
        address: address,
        contact: contact,
        email: email
    })

    res.status(200).send(Doctor);
}

const doctorDisplay = async (req, res) => {
    const Doctor= await DoctorModel.find();
    res.status(200).send(Doctor);
}


module.exports = {
    doctorSave,
    doctorDisplay
}