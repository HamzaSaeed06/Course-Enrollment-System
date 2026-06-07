import Enrollment from "../models/enrollment.model.js";

async function enroll(req, res) {
  try {
    const exists = await Enrollment.findOne({
      student: req.user._id,
      course: req.body.courseId,
    });

    if (exists) return res.json({ message: "exists" });

    const data = await Enrollment.create({
      student: req.user._id,
      course: req.body.courseId,
    });

    res.status(200).json({
      message: "Student Enroll Successfully.",
      data : data
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server Error",
    });
  }
}

async function myCourses (req, res){
  try {
    const data = await Enrollment.find({ student: req.user._id }).populate(
      "course",
    );
    res.json(data);
  } catch (error) {
    return res.status(500).json({
      message: "Server Error",
    });
  }
};


export { enroll, myCourses }