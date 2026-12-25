import axios from 'axios'
import React from 'react'
import { useState, useEffect, useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { serverUrl } from '../App.jsx'
import { FcGoogle } from 'react-icons/fc'
import { signInWithPopup } from "firebase/auth"
import { auth, googleProvider } from '../config/firebase.js'
import api from '../config/axios.js'

const Signup = () => {
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const { setUser } = useContext(AuthContext)

    const handleSignup = async () => {
        try {
            const result = await axios.post(`${serverUrl}/api/auth/signup`, {
                fullname: username,
                email: email,
                password: password
            }, { withCredentials: true })
            console.log(result.data)
        }
        catch (err) {
            console.error(err)
        }
    }

    const googleLogin = async () => {
            const data = await signInWithPopup(auth, googleProvider)
            const token = await data.user.getIdToken()
            const response = await api.post("api/auth/google", { token });
            setUser({
                id: response.data._id,
                fullname: response.data.name,
                email: response.data.email
            });
        }

    return (
        <div className="min-h-screen bg-gray-100 p-6 items-fit-center flex justify-center">
            <form className="mx-auto max-w-sm space-y-4 rounded-lg bg-white p-6 shadow" onSubmit={(e) => { e.preventDefault(); handleSignup() }}>
                <div className="space-y-1">
                    <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username</label>
                    <input type="text" id="username" className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" value={username} onChange={(e) => setUsername(e.target.value)} />
                </div>
                <div className="space-y-1">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                    <input type="email" id="email" className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="space-y-1">
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                    <input type="password" id="password" className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <button type="submit" className="w-full rounded-2xl bg-[#13151c] px-4 py-2 text-white hover:bg-gray-800 cursor-pointer">Signup</button>
                <p className="text-center text-sm text-gray-600">
                    Already have an account? <a href="/signin" className="text-blue-600 hover:underline">Signin</a>
                </p>

                <div>
                    <div className='w-[340px] bg-[#13151c] border border-white/[0.08] rounded-2xl p-7 flex flex-col gap-5'>
                        <div className='flex flex-col gap-1'>
                            <h2 className='text-[17px] font-semibold text-slate-100 tracking-tight'>Welcome BaBe AI </h2>
                            <p className='text-[13px] text-slate-500'>Please Login to continue using the app</p>
                        </div>
                        <button type='button' className='w-full flex items-center justify-center gap-3 py-[11px] rounded-xl text-sm font-medium text-black/90 bg-white hover:bg-gray-300 transition-all duration-300 cursor-pointer' onClick={googleLogin}>
                            <FcGoogle size={22} className='font-bold' />
                            Continue with Google
                        </button>
                    </div>
                </div>
            </form>
        </div>
    )
}

export default Signup