import dotenv from "dotenv"
import {dbConnect} from "./db.js"
import { app } from "./app.js"

dotenv.config()


dbConnect()
.then(()=>{


    app.listen(3000, ()=>{
        console.log("server started at port 3000");  
    })

})
