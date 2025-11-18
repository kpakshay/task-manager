import express from "express";
import task from "../models/taskSchema.js";
import { authMiddleware, roleMiddleware } from "../authMiddle.js";

const router = express.Router();


router.get("/getTasks", authMiddleware, async (req, res) => {
  const tasks = await task.find({});
  res.json(tasks);
});


router.post("/addTasks", authMiddleware, roleMiddleware("admin"), async (req, res) => {
  const { taskname, taskstatus } = req.body;
  const newTask = await task.create({ taskname, taskstatus });
  res.json(newTask);
});

export default router;



// import express from "express";
// import task from "../models/taskSchema.js";
// import authMiddleware from "../middleware/authMiddleware.js";

// const router = express.Router();

// // Protect tasks with JWT middleware
// router.get("/", authMiddleware, async (req, res) => {
//   const tasks = await task.find({});
//   res.json(tasks);
// });

// router.post("/", authMiddleware, async (req, res) => {
//   const { taskname, taskstatus } = req.body;
//   const newTask = await task.create({ taskname, taskstatus });
//   res.json(newTask);
// });

// export default router;
