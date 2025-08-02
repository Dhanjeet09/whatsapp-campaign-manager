'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import DashboardLayout from '@/components/DashboardLayout';

export default function DashboardPage() {
  const [campaigns, setCampaigns] = useState([
    { id: 1, name: 'Summer Sale 2025', status: 'completed', created: '2 hours ago', sent: 1247, delivered: 1201 },
    { id: 2, name: 'Product Launch', status: 'running', created: '1 day ago', sent: 856, delivered: 823 },
    { id: 3, name: 'Customer Survey', status: 'scheduled', created: '3 days ago', sent: 0, delivered: 0 }
  ]);

  const stats = [
    { 
      label: 'Total Campaigns', 
      value: '24', 
      change: '+12%',
      changeType: 'increase',
      icon: '💬',
      color: 'blue'
    },
    { 
      label: 'Active Contacts', 
      value: '1,247', 
      change: '+5.3%',
      changeType: 'increase',
      icon: '👥',
      color: 'green'
    },
    { 
      label: 'Messages Sent', 
      value: '12,450', 
      change: '+23%',
      changeType: 'increase',
      icon: '📨',
      color: 'purple'
    },
    { 
      label: 'Success Rate', 
      value: '94.2%', 
      change: '+2.1%',
      changeType: 'increase',
      icon: '✅',
      color: 'emerald'
    }
  ];

  useEffect(() => {
    // Simulated API call
    axios.get('/api/campaigns/recent')
      .then(res => setCampaigns(res.data))
      .catch(err => console.error('Failed to fetch campaigns', err));
  }, []);

  return (
    <DashboardLayout currentPage="Dashboard">
      <div className="p-6 space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 border border-green-100">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Welcome back, John! 👋
              </h2>
              <p className="text-gray-600">
                Here&apos;s what&apos;s happening with your WhatsApp campaigns today
              </p>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/50 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-green-600">94.2%</div>
                <div className="text-sm text-gray-600">Delivery Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-${stat.color}-100 text-${stat.color}-600 text-2xl`}>
                  {stat.icon}
                </div>
                <div className={`text-sm font-medium ${stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Campaigns */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">📋 Recent Campaigns</h3>
                <a href="/campaigns" className="text-green-600 hover:text-green-700 font-medium text-sm">
                  View all
                </a>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {campaigns.map((campaign) => (
                  <div key={campaign.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="font-medium text-gray-900">{campaign.name}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          campaign.status === 'completed' ? 'bg-green-100 text-green-800' :
                          campaign.status === 'running' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {campaign.status}
                        </span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>{campaign.created}</span>
                        <span>•</span>
                        <span>{campaign.sent} sent</span>
                        <span>•</span>
                        <span>{campaign.delivered} delivered</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-white transition-colors">
                        📊
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-white transition-colors">
                        ⚙️
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* System Status */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">🔧 System Status</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {[
                    { label: 'WhatsApp API', status: 'Connected', health: 'good' },
                    { label: 'Queue System', status: 'Active', health: 'good' },
                    { label: 'Database', status: 'Connected', health: 'good' },
                    { label: 'Webhook Service', status: 'Running', health: 'good' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <span className="text-gray-600 font-medium">{item.label}</span>
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${item.health === 'good' ? 'bg-green-500' : 'bg-red-500'}`} />
                        <span className={`text-sm font-medium ${item.health === 'good' ? 'text-green-600' : 'text-red-600'}`}>
                          {item.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">⚡ Quick Actions</h3>
              </div>
              <div className="p-6 space-y-3">
                <a href="/campaigns/new" className="flex items-center p-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors">
                  <span className="text-lg mr-3">➕</span>
                  Create New Campaign
                </a>
                <a href="/contacts/upload" className="flex items-center p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors">
                  <span className="text-lg mr-3">📤</span>
                  Upload Contacts
                </a>
                <a href="/analytics" className="flex items-center p-3 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors">
                  <span className="text-lg mr-3">📈</span>
                  View Analytics
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Chart Placeholder */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">📊 Campaign Performance (Last 30 Days)</h3>
          </div>
          <div className="p-6">
            <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-2">📈</div>
                <p className="text-gray-600 font-medium">Interactive Chart</p>
                <p className="text-sm text-gray-500">Charts component would go here (Recharts)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}