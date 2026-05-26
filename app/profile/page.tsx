'use client'
import axios from 'axios'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { toast, Toaster } from 'react-hot-toast'

export default function ProfilePage() {
  const Router = useRouter()
  const [data, setData] = useState("nothing")

  const useProfile = async () => {
    try {
      const response = await axios.get('/api/users/me')
      setData(response.data.user._id)
      toast.success("Profile data fetched successfully")
    } catch (error) {
      toast.error("Failed to fetch profile data")
    }
  }

  const logout = async () => {
    try {
      await axios.get('/api/users/logout')
      toast.success("Logged out successfully")
      Router.push('/login')
    } catch (error) {
      toast.error("Failed to log out")
    }
  }

  return (
    <div className='flex flex-col items-center justify-center min-h-screen py-2 gap-4'>
      <h1 className='text-2xl font-bold'>Profile Page</h1>
      <Toaster />
      <p><Link href={`/profile/${data}`}>{data}</Link></p>
      <button onClick={useProfile} className='bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600'>
        Get Profile Data
      </button>
      <button onClick={logout} className='bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600'>
        Logout
      </button>
    </div>
  )
}