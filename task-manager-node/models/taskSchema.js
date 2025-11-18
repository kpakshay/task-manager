
import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    taskname:String,
    // age : Number,
    taskstatus : String,
    // phone : String,
    // adress : String
})


export default mongoose.model('task',taskSchema)