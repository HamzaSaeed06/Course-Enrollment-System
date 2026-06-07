import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
    },
  description: String,
  fee: Number,
  duration: String
});

const courseModel = mongoose.model("Course", courseSchema);

export default courseModel