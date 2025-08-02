'use client';
import { useState, useEffect, useRef } from 'react';
import DashboardLayout from '@/components/DashboardLayout';

export default function LogsPage() {
  const [logs, setLogs] = useState([
    { id: '1', contact: 'John Smith', phone: '+1234567890', status: 'delivered', timestamp: '2025-01-30 14:32:15', campaign: 'Summer Sale 2025', message: 'Hi John, check out our amazing summer deals!' },
    { id: '2', contact: 'Sarah Johnson', phone: '+1234567891', status: 'read', timestamp: '2025-01-30 14:31:45', campaign: 'Summer Sale 2025', message: 'Hi Sarah, check out our amazing summer deals!' },
    { id: '3', contact: 'Mike Davis', phone: '+1234567892', status: 'failed', timestamp: '2025-01-30 14:31:12', campaign: 'Product Launch', message: 'Exciting news! Our new product is here.', error: 'Invalid phone number' },
    { id: '4', contact: 'Emily Wilson', phone: '+1234567893', status: 'sent', timestamp: '2025-01-30 14:30:56', campaign: 'Customer Survey', message: 'We value your feedback! Please take our survey.' },
    { id: '5', contact: 'David Brown', phone: '+1234567894', status: 'delivered', timestamp: '2025-01-30 14:30:23', campaign: 'Summer Sale 2025', message: 'Hi David, check out our amazing summer deals!' },
  ]);
  
  const [filteredLogs, setFilteredLogs] = useState(logs);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedCampaign, setSelectedCampaign] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLiveMode, setIsLiveMode] = useState(true);
  const [selectedLog, setSelectedLog] = useState(null);
  const logsEndRef = useRef(null);

  const statusOptions = ['all', 'sent', 'delivered', 'read', 'failed', 'clicked'];
  const campaigns = ['all', 'Summer Sale 2025', 'Product Launch', 'Customer Survey'];

  const statusColors = {
    sent: { bg: 'bg-blue-100', text: 'text-blue-800', icon: '📤' },
    delivered: { bg: 'bg-green-100', text: 'text-green-800', icon: '✅' },
    read: { bg: 'bg-purple-100', text: 'text-purple-800', icon: '👁️' },
    failed: { bg: 'bg-red-100', text: 'text-red-800', icon: '❌' },
    clicked: { bg: 'bg-orange-100', text: 'text-orange-800', icon: '🔗' },
  };

  // Simulate real-time updates
  useEffect(() => {
    if (!isLiveMode) return;

    const interval = setInterval(() => {
      const statuses = ['sent', 'delivered', 'read', 'clicked'];
      const contacts = ['Alex Johnson', 'Lisa Chen', 'Robert Martinez', 'Jennifer Lee'];
      const campaignsList = ['Summer Sale 2025', 'Product Launch', 'Customer Survey'];
      
      const newLog = {
        id: Date.now().toString(),
        contact: contacts[Math.floor(Math.random() * contacts.length)],
        phone: `+123456${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        campaign: campaignsList[Math.floor(Math.random() * campaignsList.length)],
        message: 'Real-time message update...'
      };

      setLogs(prevLogs => [newLog, ...prevLogs.slice(0, 99)]); // Keep only latest 100
    }, 3000);

    return () => clearInterval(interval);
  }, [isLiveMode]);

  // Filter logs
  useEffect(() => {
    let filtered = logs;
    
    if (selectedStatus !== 'all') {
      filtered = filtered.filter(log => log.status === selectedStatus);
    }
    
    if (selectedCampaign !== 'all') {
      filtered = filtered.filter(log => log.campaign === selectedCampaign);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(log =>
        log.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.phone.includes(searchTerm) ||
        log.campaign.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredLogs(filtered);
  }, [logs, selectedStatus, selectedCampaign, searchTerm]);

  // Auto scroll to bottom in live mode
  useEffect(() => {
    if (isLiveMode && logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, isLiveMode]);

  const exportLogs = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Contact,Phone,Status,Timestamp,Campaign,Message\n"
      + filteredLogs.map(log => 
          `"${log.contact}","${log.phone}","${log.status}","${log.timestamp}","${log.campaign}","${log.message}"`
        ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `whatsapp_logs_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <DashboardLayout currentPage="Logs">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">📡 Real-time Delivery Logs</h2>
            <p className="text-gray-600 mt-1">Monitor message delivery status and webhooks</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 sm:mt-0">
            <button
              onClick={() => setIsLiveMode(!isLiveMode)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center ${
                isLiveMode 
                  ? 'bg-green-600 hover:bg-green-700 text-white' 
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
              }`}
            >
              {isLiveMode ? '🔴' : '⏸️'} {isLiveMode ? 'Live' : 'Paused'}
            </button>
            <button
              onClick={exportLogs}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center"
            >
              📤 Export CSV
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {statusOptions.slice(1).map(status => {
            const count = logs.filter(log => log.status === status).length;
            const colors = statusColors[status];
            return (
              <div key={status} className="bg-white p-4 rounded-xl border border-gray-200">
                <div className="flex items-center">
                  <div className={`p-2 ${colors.bg} rounded-lg mr-3`}>
                    <span className="text-lg">{colors.icon}</span>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{count}</p>
                    <p className="text-sm text-gray-600 capitalize">{status}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
              {/* Search */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search logs..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 w-full sm:w-64"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
              </div>

              {/* Status Filter */}
              <div>
                <select
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                >
                  {statusOptions.map(status => (
                    <option key={status} value={status}>
                      {status === 'all' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Campaign Filter */}
              <div>
                <select
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  value={selectedCampaign}
                  onChange={(e) => setSelectedCampaign(e.target.value)}
                >
                  {campaigns.map(campaign => (
                    <option key={campaign} value={campaign}>
                      {campaign === 'all' ? 'All Campaigns' : campaign}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Showing {filteredLogs.length} of {logs.length} logs
              </span>
              {isLiveMode && (
                <div className="flex items-center text-green-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
                  <span className="text-sm font-medium">Live Updates</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Logs Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Message Delivery Logs</h3>
          </div>
          <div className="overflow-x-auto max-h-96 overflow-y-auto">
            <table className="w-full">
              <thead className="bg-gray-50 sticky top-0">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Phone
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Campaign
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Timestamp
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredLogs.map((log, index) => {
                  const colors = statusColors[log.status];
                  return (
                    <tr key={log.id} className={`hover:bg-gray-50 ${index === 0 && isLiveMode ? 'animate-pulse bg-green-50' : ''}`}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-medium text-sm mr-3">
                            {log.contact.charAt(0)}
                          </div>
                          <div className="text-sm font-medium text-gray-900">{log.contact}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 font-mono">{log.phone}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors.bg} ${colors.text}`}>
                          <span className="mr-1">{colors.icon}</span>
                          {log.status}
                        </span>
                        {log.error && (
                          <div className="text-xs text-red-600 mt-1">{log.error}</div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{log.campaign}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{log.timestamp}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button
                          onClick={() => setSelectedLog(log)}
                          className="text-blue-600 hover:text-blue-900 mr-3"
                        >
                          👁️ View
                        </button>
                        <button className="text-green-600 hover:text-green-900">
                          🔄 Retry
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div ref={logsEndRef} />
          </div>
        </div>

        {/* Log Detail Modal */}
        {selectedLog && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-2xl mx-4 max-h-96 overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">📋 Message Details</h3>
                <button
                  onClick={() => setSelectedLog(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Contact</label>
                    <p className="text-sm text-gray-900">{selectedLog.contact}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Phone</label>
                    <p className="text-sm text-gray-900 font-mono">{selectedLog.phone}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Status</label>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[selectedLog.status].bg} ${statusColors[selectedLog.status].text}`}>
                      {statusColors[selectedLog.status].icon} {selectedLog.status}
                    </span>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Campaign</label>
                    <p className="text-sm text-gray-900">{selectedLog.campaign}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Timestamp</label>
                    <p className="text-sm text-gray-900">{selectedLog.timestamp}</p>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message Content</label>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-sm text-gray-900">{selectedLog.message}</p>
                  </div>
                </div>

                {selectedLog.error && (
                  <div>
                    <label className="block text-sm font-medium text-red-700 mb-2">Error Details</label>
                    <div className="bg-red-50 rounded-lg p-3">
                      <p className="text-sm text-red-900">{selectedLog.error}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => setSelectedLog(null)}
                    className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Close
                  </button>
                  {selectedLog.status === 'failed' && (
                    <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                      🔄 Retry Send
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}