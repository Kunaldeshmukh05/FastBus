    import dotenv from "dotenv";
    import connectToDb from "./src/db/db.js";
    dotenv.config();
    import {app} from "./src/app.js";

    connectToDb()

    app.get('/api', (req,res)=>{
        res.send('Success ✅ FastBus server is listening and you will be getting response')
    })

    
        app.listen(process.env.PORT, () => {
    console.log("\x1b[32m%s\x1b[0m", `✅ Server is running on port ${process.env.PORT}`);
    });