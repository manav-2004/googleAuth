import React from 'react'
import {useGoogleLogin} from "@react-oauth/google"

function Login() {


  const googleRes = async (authRes)=>{

    try {

      //send this to backend for authentication authRes["code"]

      console.log("success")
      console.log(authRes)

    } catch (error) {
      console.log(error)
    }

  }

    const fn = useGoogleLogin({
      onSuccess : googleRes,
      onError : googleRes,
      flow : "auth-code"  
    })


  return (
    <div className='w-full h-screen flex justify-center items-center font-mono'>
      <button onClick={fn} className='outline-none border-2 rounded-lg px-4 py-2 border-cyan-700'>Login</button>
    </div>
  )
}

export default Login