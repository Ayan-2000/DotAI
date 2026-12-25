import React from 'react'
import { serverUrl } from '../App.jsx'
import axios from 'axios'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext.jsx'
import { useNavigate } from 'react-router-dom'

const Nav = () => {
  const { user, setUser } = useContext(AuthContext)
  const navigate = useNavigate()
  const handleSignOut = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/signout`, { withCredentials: true }) 
      setUser(null)
      navigate('/signin')
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <nav className="flex items-center justify-between bg-gray-800 px-6 py-4 shadow font-bold ">
      <a href="/" className='text-[16px] font-bold text-slate-100 tracking-tight flex-1 text-2xl'>BaBe AI</a>
      <div className="flex gap-4">
        <a href="/signin" className="text-red-500 hover:text-red-500 hover:font-bold duration-200 transition-all hover:text-lg" onClick={handleSignOut}>
          Sign Out
        </a>
      </div>
    </nav>
  )
}

export default Nav