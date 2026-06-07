import Course from "../models/course.model.js";

async function createCourse (req, res) {
    try{
  const data = await Course.create(req.body);
  res.status(200).json({
    message : "Course Created."
  });
  } catch (error) {
    
    return res.status(500).json({
      message: "Server Error",
    });
  }
};

async function getCourses(req, res){
    try{
  const data = await Course.find();
  res.status(200).json({
    message : "Course fetch Successfully.",
    data : data
  });
  } catch (error) {
    
    return res.status(500).json({
      message: "Server Error",
    });
  }
};


export { createCourse, getCourses};