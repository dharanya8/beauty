import React, { useState } from 'react'
import Button from '../../../components/ui/button'
import Input from '../../../components/ui/input'

const ProfilePage = () => {
  const [profile, setProfile] = useState({
    name: 'Admin User',
    email: 'admin@beautystore.com',
    role: 'Super Admin',
    joined: 'January 2024',
  })
  
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-800">Admin Profile</h1>
        <p className="text-neutral-500 mt-1">Manage your account information</p>
      </div>
      
      <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
        <div className="bg-gradient-to-r from-beauty-pink-100 to-beauty-pink-50 p-8 text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-beauty-pink-400 to-beauty-pink-600 rounded-full mx-auto flex items-center justify-center text-white text-3xl font-bold shadow-lg">
            {profile.name.charAt(0)}
          </div>
          <h2 className="text-xl font-bold text-neutral-800 mt-4">{profile.name}</h2>
          <p className="text-neutral-600">{profile.role}</p>
        </div>
        
        <div className="p-6 space-y-5">
          <Input
            label="Full Name"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
          />
          
          <Input
            label="Email Address"
            type="email"
            value={profile.email}
            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
          />
          
          <div className="pt-4 flex gap-3">
            <Button>Update Profile</Button>
            <Button variant="outline">Change Password</Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage