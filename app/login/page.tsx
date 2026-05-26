'use client'
import { useEffect, useState } from "react";
import axios from "axios";
import { toast, Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const Router = useRouter();
  const [user, setUser] = useState({
    email: '',
    password: '',
  })

  const [disabled, setDisabled] = useState(false)
  const [loading, setLoading] = useState(false)

  const onLogin = async () => {
    try {
      setDisabled(true)
      setLoading(true)
      await axios.post('/api/users/login', user)
      toast.success('Login successful')
      Router.push('/profile')
    } catch (error: any) {
      toast.error(error?.response?.data || 'Something went wrong')
    } finally {
      setDisabled(false)
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user.email.length > 0 && user.password.length > 0) {
      setDisabled(false)
    } else {
      setDisabled(true)
    }
  }, [user])

  return (
    <div className=" flex flex-col justify-center items-center min-h-screen py-2">
      <h1>{loading ? 'Processing...' : 'Login'}</h1>
      <Toaster />
      <hr />
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        value={user.email}
        onChange={(e) => setUser({ ...user, email: e.target.value })}
        placeholder="email"
         className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border=gray-600"
      />
      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        value={user.password}
        onChange={(e) => setUser({ ...user, password: e.target.value })}
        placeholder="password"
         className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border=gray-600"
      />
      <button
        onClick={onLogin}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg disabled:bg-gray-400"
      >
        {disabled ? 'Please fill all fields' : 'Login'}
      </button>
      <p className=" mt-4">
        <Link href="/signup" className=" text-blue-500">
          Signup
        </Link>
      </p>
    </div>
  )
}