const router = require("express").Router();
const Student = require("../models/Student");
const auth = require("../middleware/auth");
router.post("/student", auth, async (req, res) => {
  try {
    const { name, rollNo, course, department, email, phone } = req.body;

    const student = new Student({
      userId: req.user.id,
      name,
      rollNo,
      course,
      department,
      email,
      phone
    });

    await student.save();

    res.json({ msg: "Student Added Successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Server Error" });
  }
});

router.get("/students", auth, async (req, res) => {
  try {
    const data = await Student.find({
      userId: req.user.id
    });

    res.json(data);
  } catch (err) {
    res.status(500).json({ msg: "Server Error" });
  }
});

router.put("/student/:id", auth, async (req, res) => {
  try {
    await Student.findByIdAndUpdate(req.params.id, req.body);

    res.json({ msg: "Student Updated Successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Server Error" });
  }
});

router.delete("/student/:id", auth, async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);

    res.json({ msg: "Student Deleted Successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Server Error" });
  }
});

module.exports = router;