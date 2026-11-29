// require('dotenv').config({path:'.env'})


import dotenv from "dotenv";

dotenv.config({
    path : './.env'
})

// import express from "express";
import connectDB from "./db/index.js";
import {app} from "./app.js"

// const app = express();

connectDB()
.then(() => {
    app.listen(process.env.PORT || 8000, () => {
        console.log(`Server is running at ${process.env.PORT}`);
    })
})
.catch((err) => {
    console.log("MongoDB db connection Failed !!! ", err)
})
















// import express from "express";
// const app = express();

// ;(async () => {
//     try{
//     await mongoose.connect(`${process.env.MONGODB_URI}/{DB_NAME}`);
//     app.on("error", (err) =>{
//         console.log("Error : ", err);
//         throw err
//     })

//     app.listen(process.env.PORT, () =>{
//         console.log(`App is listening on port ${process.env.PORT}`)
//     })
//     }
//     catch(error){
//         console.log("Error : ", error);
//         throw error
//     }
// })