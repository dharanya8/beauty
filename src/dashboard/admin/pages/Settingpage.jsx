import React, { useState } from 'react'
import Button from '../../../components/ui/button'
import Input from '../../../components/ui/input'
import Switch from '../../../components/ui/switch'

const SettingsPage = () => {
  const [settings, setSettings] = useState({
    storeName: 'BeautyStore',
    storeEmail: 'admin@beautystore.com',
    currency: 'USD',
    emailNotifications: true,
    lowStockAlerts: true,
  })
  
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-800">Settings</h1>
        <p className="text-neutral-500 mt-1">Manage your store preferences</p>
      </div>
      
      <div className="bg-white rounded-2xl shadow-soft p-6 space-y-5">
        <Input
          label="Store Name"
          value={settings.storeName}
          onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
        />
        
        <Input
          label="Store Email"
          type="email"
          value={settings.storeEmail}
          onChange={(e) => setSettings({ ...settings, storeEmail: e.target.value })}
        />
        
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1.5">Currency</label>
          <select className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-beauty-pink-500">
            <option>USD ($)</option>
            <option>EUR (€)</option>
            <option>GBP (£)</option>
          </select>
        </div>
        
        <div className="flex justify-between items-center py-2">
          <span className="text-sm text-neutral-700">Email Notifications</span>
          <Switch checked={settings.emailNotifications} onChange={() => setSettings({ ...settings, emailNotifications: !settings.emailNotifications })} />
        </div>
        
        <div className="flex justify-between items-center py-2">
          <span className="text-sm text-neutral-700">Low Stock Alerts</span>
          <Switch checked={settings.lowStockAlerts} onChange={() => setSettings({ ...settings, lowStockAlerts: !settings.lowStockAlerts })} />
        </div>
        
        <div className="pt-4">
          <Button>Save Changes</Button>
        </div>
      </div>
    </div>
  )
}

export default SettingsPage