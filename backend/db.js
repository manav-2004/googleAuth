import mongoose from "mongoose"

export const dbConnect = async ()=>{
    try {
        
        await mongoose.connect(process.env.DB_URL)
        console.log("Db connected successfully")

    } catch (error) {
        console.log("Error on connecting with db")
        process.exit(1)
    }
}