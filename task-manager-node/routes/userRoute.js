// import express from "express";
// import user from "../models/userSchema"
// const router=express.Router()

// router.get('/', (req,res)=>{

// })

// router.post('/adduser', async (req, res) => {
//     console.log("post")
//     // const { name, age, email, phone, adress } = req.body;
//     try {
//         // const users = await user.create({ name, age, email, phone, adress })
//         const users = await user.create({ name:"Akshay", age:25, email:"kpakshay98@gmail.com", phone:"6282134245", adress:"Kannur" })
//         res.send(users)
//         console.log(users, "KOoo")
//     } catch (err) {
//         console.log("registration Errorr", err)
//     }
// })