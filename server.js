const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());
mongoose.connect('mongodb://localhost:27017/attendance', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log(err));
const studentSchema = new mongoose.Schema({
  name: String,
  rollNo: String
});
const Student = mongoose.model('Student', studentSchema);
const attendanceSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
  date: { type: Date, default: Date.now },
  status: { type: String, enum: ['Present', 'Absent'], default: 'Absent' }
});
const Attendance = mongoose.model('Attendance', attendanceSchema);
app.post('/students', async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
app.get('/students', async (req, res) => {
  const students = await Student.find();
  res.json(students);
});
app.post('/attendance', async (req, res) => {
  try {
    const attendance = new Attendance(req.body);
    await attendance.save();
    res.status(201).json(attendance);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
app.get('/attendance/:studentId', async (req, res) => {
  const records = await Attendance.find({ student: req.params.studentId }).populate('student');
  res.json(records);
});
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));