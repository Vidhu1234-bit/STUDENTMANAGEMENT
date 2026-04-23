import { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [course, setCourse] = useState("");
  const [department, setDepartment] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const token = localStorage.getItem("token");

  const loadData = () => {
    axios
      .get("http://localhost:5000/students", {
        headers: { token }
      })
      .then((res) => setStudents(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadData();
  }, []);

  const addStudent = async () => {
    try {
      await axios.post(
        "http://localhost:5000/student",
        {
          name,
          rollNo,
          course,
          department,
          email,
          phone
        },
        {
          headers: { token }
        }
      );

      setName("");
      setRollNo("");
      setCourse("");
      setDepartment("");
      setEmail("");
      setPhone("");

      loadData();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container">
      <h1>Student Dashboard</h1>

      <div className="form">
        <input
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Roll No"
          value={rollNo}
          onChange={(e) => setRollNo(e.target.value)}
        />

        <input
          placeholder="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />

        <input
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button onClick={addStudent}>Add Student</button>
      </div>

      {students.map((item, index) => (
        <div className="card" key={index}>
          <h3>{item.name}</h3>
          <p>🎓 Roll No: {item.rollNo}</p>
          <p>📘 Course: {item.course}</p>
          <p>🏢 Department: {item.department}</p>
          <p>📧 Email: {item.email}</p>
          <p>📞 Phone: {item.phone}</p>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;