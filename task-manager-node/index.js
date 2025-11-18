import express from "express";
import cors from "cors";
import connect from "./mongodb.js";
import authRoutes from "./routes/authroute.js";
// import userRoutes from "./routes/userRoutes.js";
import taskRoutes from "./routes/taskroute.js";
import dotenv from 'dotenv';
dotenv.config()

const app = express();
// const port = 3001;

app.use(express.json());
app.use(cors());
connect();


app.use("/auth", authRoutes);
// app.use("/users", userRoutes);
app.use("/tasks", taskRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});




// // const express= require('express')
// import express from "express";
// import user from "./models/userSchema.js"
// import task from "./models/taskSchema.js"
// import connect from "./mongodb.js";

// import cors from 'cors';
// // import dotenv from 'dotenv';

// const app=express()
// const port=3000;

// app.use(express.json())
// app.use(cors())
// connect();
// app.get('/',(req,res)=>{
//     res.send("hii")
// })

// app.get('/getUsers', async (req, res) => {
//     console.log("get")
//     try {
//         const users = await user.find({})
//         res.send(users)
//         console.log(users, "iiiiiiiii")
//     } catch (err) {
//         console.log("registration Errorr", err)
//     }
// })

// app.post('/adduser', async (req, res) => {
//     console.log("post")
//     const { name, age, email, phone, adress } = req.body;
//     try {
//         const users = await user.create({ name, age, email, phone, adress })
//         // const users = await user.create({ name:"Jayy", age:25, email:"kpakshay98@gmail.com", phone:"6282134245", adress:"Kannur" })
//         res.send(users)
//         console.log(users, "KOoo")
//     } catch (err) {
//         console.log("registration Errorr", err)
//     }
// })

// app.get('/getTasks', async (req, res) => {
//     console.log("get")
//     try {
//         const tasks = await task.find({})
//         res.send(tasks)
//         console.log(tasks, "taskssss")
//     } catch (err) {
//         console.log("registration Errorr", err)
//     }
// })

// app.post('/addTask', async (req, res) => {
//     console.log("post")
//     const { taskname, taskstatus } = req.body;
//     try {
//         const tasks = await task.create({ taskname, taskstatus})
//         res.send(tasks)
//         console.log(tasks, "tasksinserted")
//     } catch (err) {
//         console.log("registration Errorr", err)
//     }
// })


// app.listen(port, ()=>{
//     console.log("App is litening")
// })