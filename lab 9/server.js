const express = require("express");
const mongoose = require("mongoose");
const courseRouter = require("./routes/courseRouter");

const app = express();

app.use(express.json());
app.use("/api/courses", courseRouter);

const uri = "mongodb+srv://hanatamer1979_db_user:OJYaiH3eh3BPsBuE@cluster0.n7otyco.mongodb.net/";
const PORT = 5000;

mongoose
  .connect(uri)
  .then(() => {
    console.log("Successful Connection to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => console.log(error));