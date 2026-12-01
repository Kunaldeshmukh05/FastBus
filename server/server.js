    import dotenv from "dotenv";
    import connectToDb from "./src/db/db.js";
    dotenv.config();
    import {app} from "./src/app.js";
import mongoose from "mongoose";
    //import {User} from './src/models/user.models.js'
    connectToDb()

    app.get('/api', (req,res)=>{
        res.send('Success ✅ FastBus server is listening and you will be getting response')
    })

    //Register User

    app.post('/api/register',async(req,res)=>{
        try{

            const {name,email,age} = req.body;

            if( !name || ! email || !age ){
                 return res.status(400).send("Enter the required details");
            }

           await mongoose.connection.
            collection('users').insertOne({name,email,age});

            res.status(201).send("User data saved successfully");


        }catch(error){

            console.log(error,"something went wrong")

            res.status(500).send("Internal Server Error")
        }
    })


    
        app.listen(process.env.PORT,'0.0.0.0', () => {
    console.log("\x1b[32m%s\x1b[0m", `✅ Server is running on port ${process.env.PORT}`);
    });