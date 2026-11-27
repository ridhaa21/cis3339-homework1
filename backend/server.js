
const path = require('path');

require('dotenv').config({
    path: path.join(__dirname, '.env')
});
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

app.use(cors());
app.use(express.json());

// --------------------
// MongoDB connection
// --------------------

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Connected to MongoDB successfully'))
    .catch((error) => {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    });

// --------------------
// Database models
// --------------------

const studentSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    studentId: { type: String, required: true, unique: true, trim: true },
    phone: { type: String, required: true, trim: true },
    zip: { type: String, required: true, trim: true }
});

const courseSchema = new mongoose.Schema({
    courseId: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true }
});

const enrollmentSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student',
        required: true
    },
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true
    }
});

// Prevent the same student from enrolling in the same course twice.
enrollmentSchema.index(
    { student: 1, course: 1 },
    { unique: true }
);

const Student = mongoose.model('Student', studentSchema);
const Course = mongoose.model('Course', courseSchema);
const Enrollment = mongoose.model('Enrollment', enrollmentSchema);

// --------------------
// Student routes
// --------------------

// Get all students or search by name.
app.get('/api/students', async (req, res) => {
    const filter = {};

    if (req.query.name) {
        filter.name = { $regex: req.query.name, $options: 'i' };
    }

    const students = await Student.find(filter).sort({ name: 1 });
    res.json(students);
});

// Add a student.
app.post('/api/students', async (req, res) => {
    const { name, studentId, phone, zip } = req.body;

    if (!name || !studentId || !phone || !zip) {
        return res.status(400).json({
            error: 'All student fields are required.'
        });
    }

    const student = await Student.create({
        name,
        studentId,
        phone,
        zip
    });

    res.status(201).json(student);
});

// Delete a student and their enrollments.
app.delete('/api/students/:id', async (req, res) => {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
        return res.status(404).json({ error: 'Student not found.' });
    }

    await Enrollment.deleteMany({ student: student._id });

    res.json({ message: 'Student and related enrollments deleted.' });
});

// --------------------
// Course routes
// --------------------

// Get all courses.
app.get('/api/courses', async (req, res) => {
    const courses = await Course.find().sort({ courseId: 1 });
    res.json(courses);
});

// Add a course.
app.post('/api/courses', async (req, res) => {
    const { courseId, name } = req.body;

    if (!courseId || !name) {
        return res.status(400).json({
            error: 'Course ID and course name are required.'
        });
    }

    const course = await Course.create({ courseId, name });

    res.status(201).json(course);
});

// Delete a course and its enrollments.
app.delete('/api/courses/:id', async (req, res) => {
    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
        return res.status(404).json({ error: 'Course not found.' });
    }

    await Enrollment.deleteMany({ course: course._id });

    res.json({ message: 'Course and related enrollments deleted.' });
});

// --------------------
// Enrollment routes
// --------------------

// Get enrollments, optionally filtered by course.
app.get('/api/enrollments', async (req, res) => {
    const filter = {};

    if (req.query.courseId) {
        filter.course = req.query.courseId;
    }

    const enrollments = await Enrollment.find(filter)
        .populate('student')
        .populate('course');

    res.json(enrollments);
});

// Enroll a student in a course.
app.post('/api/enrollments', async (req, res) => {
    const { studentId, courseId } = req.body;

    if (!studentId || !courseId) {
        return res.status(400).json({
            error: 'Student and course are required.'
        });
    }

    const student = await Student.findById(studentId);
    const course = await Course.findById(courseId);

    if (!student || !course) {
        return res.status(404).json({
            error: 'Student or course not found.'
        });
    }

    const enrollment = await Enrollment.create({
        student: student._id,
        course: course._id
    });

    res.status(201).json(enrollment);
});

// Remove an enrollment.
app.delete('/api/enrollments/:id', async (req, res) => {
    const enrollment = await Enrollment.findByIdAndDelete(req.params.id);

    if (!enrollment) {
        return res.status(404).json({ error: 'Enrollment not found.' });
    }

    res.json({ message: 'Enrollment deleted.' });
});
// Serve the Vue production build
const frontendPath = path.join(__dirname, '../frontend/dist');

app.use(express.static(frontendPath));

// Send all non-API routes to Vue Router
app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'));
});

// --------------------
// Error handling
// --------------------

app.use((error, req, res, next) => {
    console.error(error);

    if (error.code === 11000) {
        return res.status(409).json({
            error: 'That ID already exists.'
        });
    }

    if (error.name === 'CastError') {
        return res.status(400).json({ error: 'Invalid ID.' });
    }

    if (error.name === 'ValidationError') {
        return res.status(400).json({ error: error.message });
    }

    res.status(500).json({ error: 'Internal server error.' });
});

// --------------------
// Start server
// --------------------

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
