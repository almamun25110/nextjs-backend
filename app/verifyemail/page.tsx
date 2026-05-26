'use client'
import { useEffect, useState } from "react"
import axios from "axios"
import Link from "next/link";

export default function VerifyEmailPage() {
    const [ token, setToken ] = useState("");
    const [ verifyed, setVerified ] = useState(false);
    const [ error, setError ] = useState(false);

    const verifyEmail = async () => {
        try{
            const response = await axios.post("/api/users/verifyemail", { token })
            if(response.status === 200) {
                setVerified(true)
                setError(false)
            }
        } catch (err) {
            setError(true)
        }
    }

    useEffect(() => {
        setError(false);
        const urlToken= window.location.search.split("token=")[1];
        setToken(urlToken);

        if(urlToken) {
            verifyEmail();
        } else {
            setError(true);
        }
    }, []);

  return (
    <div className=" flex flex-col items-center justify-center min-h-screen py-2">
        <h1 className=" text-2xl font-bold mb-4">Verify Email</h1>
        <div className=" mb-4">
            { verifyed ? (
                <div>
                    <p className=" text-green-500">Your email has been verified successfully!</p>
                    <Link href="/login" className=" text-blue-500 underline">Go to Login</Link>
                </div>
            ) : (
                <p className=" text-gray-500">Verifying your email...</p>
            ) }
        </div>
        { error && <p className=" text-red-500">There was an error verifying your email. Please try again.</p> }
    </div>
  )
}