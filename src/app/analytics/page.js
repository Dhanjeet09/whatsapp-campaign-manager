'use client';
import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';

export default function AnalyticsPage() {
  const [selectedCampaign, setSelectedCampaign] = useState('all');
  const [dateRange, setDateRange] = useState('30d');

  const campaigns = [
    { id: 'all', name: 'All Campaigns' },
    { id: '1', name: 'Summer Sale 2025' },
    { id: '2', name: 'Product Launch' },
    { id: '3', name: 'Customer Survey' }
  ];

  const analyticsData = {
    overview: [
      { label: 'Messages Sent', value: '12,450', change: '+23%', changeType: 'increase', icon: '📤' },
      { label: 'Delivered', value: '11,734', change: '+18%', changeType: 'increase', icon: '✅' },
      { label: 'Read', value: '9,245', change: '+15%', changeType: 'increase', icon: '👁️' },
      { label: 'Clicked', value: '2,156', change: '+28%', changeType: 'increase', icon: '🔗' },
    ],
    rates: [
      { label: 'Delivery Rate', value: '94.2%', color: 'green' },
      { label: 'Open Rate', value: '78.8%', color: 'blue' },
      { label: 'Click Rate', value: '23.3%', color: 'purple' },
      { label: 'Response Rate', value: '12.7%', color: 'orange' },
    ]
  };

  const recentActivity = [
    { campaign: 'Summer Sale 2025', action: 'delivered', count: 145, time: '2 minutes ago' },
    { campaign: 'Product Launch', action: 'clicked', count: 23, time: '5 minutes ago' },
    { campaign: 'Customer Survey', action: 'sent', count: 89, time: '12 minutes ago' },
    { campaign: 'Summer Sale 2025', action: 'replied', count: 12, time: '18 minutes ago' },
  ];

  return (
    <DashboardLayout currentPage="Analytics">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">📈 Campaign Analytics</h2>
            <p className="text-gray-600 mt-1">Track performance and engagement metrics</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 sm:mt-0">
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center">
              📊 Export Report
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Campaign</label>
                <select
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  value={selectedCampaign}
                  onChange={(e) => setSelectedCampaign(e.target.value)}
                >
                  {campaigns.map(campaign => (
                    <option key={campaign.id} value={campaign.id}>{campaign.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Time Period</label>
                <select
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                >
                  <option value="7d">Last 7 days</option>
                  <option value="30d">Last 30 days</option>
                  <option value="90d">Last 90 days</option>
                  <option value="1y">Last year</option>
                </select>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="date"
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
              <span className="text-gray-500">to</span>
              <input
                type="date"
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {analyticsData.overview.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-blue-100 rounded-xl text-blue-600 text-2xl">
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

        {/* Charts and Rates */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Performance Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">📊 Performance Trends</h3>
            </div>
            <div className="p-6">
              <div className="h-80 bg-gray-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">📈</div>
                  <p className="text-gray-600 font-medium">Interactive Chart</p>
                  <p className="text-sm text-gray-500">Recharts component would render here</p>
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-center space-x-4 text-sm">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                        <span>Messages Sent</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                        <span>Delivered</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
                        <span>Read</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Success Rates */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">🎯 Success Rates</h3>
            </div>
            <div className="p-6 space-y-4">
              {analyticsData.rates.map((rate, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600">{rate.label}</span>
                    <span className="text-sm font-bold text-gray-900">{rate.value}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full bg-${rate.color}-500`}
                      style={{ width: rate.value }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity & Top Performing */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">🔔 Recent Activity</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                        activity.action === 'delivered' ? 'bg-green-100 text-green-600' :
                        activity.action === 'clicked' ? 'bg-blue-100 text-blue-600' :
                        activity.action === 'sent' ? 'bg-gray-100 text-gray-600' :
                        'bg-purple-100 text-purple-600'
                      }`}>
                        {activity.action === 'delivered' ? '✅' :
                         activity.action === 'clicked' ? '🔗' :
                         activity.action === 'sent' ? '📤' : '💬'}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {activity.count} {activity.action}
                        </p>
                        <p className="text-xs text-gray-500">{activity.campaign}</p>
                      </div>
                    </div>
                    <span className="text-xs text-gray-500">{activity.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Top Performing Campaigns */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">🏆 Top Performing</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {[
                  { name: 'Summer Sale 2025', rate: '96.2%', sent: 1247, color: 'green' },
                  { name: 'Product Launch', rate: '94.8%', sent: 856, color: 'blue' },
                  { name: 'Customer Survey', rate: '91.3%', sent: 432, color: 'purple' },
                ].map((campaign, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm bg-${campaign.color}-500`}>
                        {index + 1}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{campaign.name}</p>
                        <p className="text-xs text-gray-500">{campaign.sent} messages sent</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-gray-900">{campaign.rate}</p>
                      <p className="text-xs text-gray-500">delivery rate</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Metrics Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">📋 Detailed Campaign Metrics</h3>
              <button className="text-green-600 hover:text-green-700 font-medium text-sm">
                Export CSV
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Campaign
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sent
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Delivered
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Read
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Clicked
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Delivery Rate
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {[
                  { name: 'Summer Sale 2025', sent: 1247, delivered: 1201, read: 945, clicked: 234, rate: '96.2%', status: 'completed' },
                  { name: 'Product Launch', sent: 856, delivered: 812, read: 656, clicked: 89, rate: '94.8%', status: 'completed' },
                  { name: 'Customer Survey', sent: 432, delivered: 394, read: 312, clicked: 67, rate: '91.3%', status: 'running' },
                  { name: 'Newsletter Q1', sent: 2341, delivered: 2198, read: 1876, clicked: 445, rate: '93.9%', status: 'completed' },
                ].map((campaign, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{campaign.name}</div>
                          <div className={`text-xs ${
                            campaign.status === 'completed' ? 'text-green-600' : 'text-blue-600'
                          }`}>
                            {campaign.status}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                      {campaign.sent.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {campaign.delivered.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {campaign.read.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {campaign.clicked}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {campaign.rate}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button className="text-blue-600 hover:text-blue-900">📊</button>
                        <button className="text-green-600 hover:text-green-900">📤</button>
                        <button className="text-gray-400 hover:text-gray-600">⋮</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}