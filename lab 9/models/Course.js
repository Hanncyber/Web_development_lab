const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  title: String,
  description: String,                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         
  instructor: String,
  price: Number,
  category: String,
  enrolledStudents: {
    type: Number,
    default: 0,
  },
});

module.exports = mongoose.model("Courses", courseSchema);