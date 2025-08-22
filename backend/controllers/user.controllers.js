import { oauth2Client } from "../utils/googleConfig.js"
import axios from "axios"

export const login = async(req, res)=>{

    try {

        
        const { code } = req.query

        const googleResponse = await oauth2Client.getToken(code)
        
        //oauth2Client.setCredentials(googleResponse.tokens) //no need to set if only for authentication
        
        const user = await axios.get(`https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${googleResponse.tokens.access_token}`)

        //user contains all the info we need (particulary email)
        //tokens not needed at all for further
        
        res.status(200)
        .json({
            firstRes : googleResponse.tokens,
            secondres : user.data
        })


    } catch (error) {

        console.log(error)
        throw error
    }


    const user = await Teacher.findById(id).populate("myTest") 


}