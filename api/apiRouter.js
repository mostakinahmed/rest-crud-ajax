const express = require("express");
const router = express();

//data list
let employees = [
  {
    id: "_a1b2c",
    fname: "John",
    lname: "Doe",
    email: "john.doe@example.com",
    ipaddress: "192.168.1.10",
    gender: "Male",
  },
  {
    id: "_d3e4f",
    fname: "Jane",
    lname: "Smith",
    email: "jane.smith@example.com",
    ipaddress: "192.168.1.11",
    gender: "Female",
  },
  {
    id: "_g5h6i",
    fname: "Alice",
    lname: "Brown",
    email: "alice.brown@example.com",
    ipaddress: "192.168.1.12",
    gender: "Female",
  },
  {
    id: "_j7k8l",
    fname: "Bob",
    lname: "Johnson",
    email: "bob.johnson@example.com",
    ipaddress: "192.168.1.13",
    gender: "Male",
  },
  {
    id: "_m9n0o",
    fname: "Emma",
    lname: "Davis",
    email: "emma.davis@example.com",
    ipaddress: "192.168.1.14",
    gender: "Female",
  },
  {
    id: "_p1q2r",
    fname: "Liam",
    lname: "Wilson",
    email: "liam.wilson@example.com",
    ipaddress: "192.168.1.15",
    gender: "Male",
  },
  {
    id: "_s3t4u",
    fname: "Olivia",
    lname: "Taylor",
    email: "olivia.taylor@example.com",
    ipaddress: "192.168.1.16",
    gender: "Female",
  },
  {
    id: "_v5w6x",
    fname: "Noah",
    lname: "Anderson",
    email: "noah.anderson@example.com",
    ipaddress: "192.168.1.17",
    gender: "Male",
  },
  {
    id: "_y7z8a",
    fname: "Ava",
    lname: "Thomas",
    email: "ava.thomas@example.com",
    ipaddress: "192.168.1.18",
    gender: "Female",
  },
  {
    id: "_b9c0d",
    fname: "Ethan",
    lname: "Moore",
    email: "ethan.moore@example.com",
    ipaddress: "192.168.1.19",
    gender: "Male",
  },
];

//get unique id

let getID = () => {
  return "_" + Math.random().toString(36).substr(2, 5);
};

//----------------REST api configuration----------------
//GET Req
router.get("/employees", (req, res) => {
  console.log(
    `GET req received at server...${new Date().toLocaleDateString()}`
  );
  res.send(employees);
});

//POST Req
router.post("/employees", (req, res) => {
  let newEmployee = {
    id: getID(),
    fname: req.body.fname,
    fname: req.body.lname,
    email: req.body.email,
    ipaddress: req.body.ipaddress,
    gender: req.body.gender,
  };

  employees.push(newEmployee);
  console.log(
    `POST req received at server...${new Date().toLocaleDateString()}`
  );
  res.json({ msg: "Post req is success" });
});

//PUT Req
router.put("/employees/:id", (req, res) => {
  let empID = req.params.id;
  let newEmployee = {
    id: empID,
    fname: req.body.fname,
    fname: req.body.lname,
    email: req.body.email,
    ipaddress: req.body.ipaddress,
    gender: req.body.gender,
  };

  let existingEmployee = employees.find((employee) => {
    return employee.id === empID;
  });
  employees.splice(employees.indexOf(existingEmployee), 1, newEmployee);

  console.log(
    `PUT req received at server...${new Date().toLocaleDateString()}`
  );
  res.json({ msg: "Put req is success" });
});

//DELETE Req
router.delete("/employees/:id", (req, res) => {
  let empID = req.params.id;
  employees = employees.filter((employee) => {
    return employee.id != empID;
  });

  console.log(
    `PUT req received at server...${new Date().toLocaleDateString()}`
  );
  res.json({ msg: "Put req is success" });
});
console.log(`Del req received at server...${new Date().toLocaleDateString()}`);
res.json({ msg: "DEL req is success" });

module.exports = router;
