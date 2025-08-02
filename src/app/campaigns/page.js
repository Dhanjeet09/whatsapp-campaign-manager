'use client';
import { useState } from 'react';
import axios from 'axios';
import DashboardLayout from '@/components/DashboardLayout';

export default function CampaignPage() {
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');
  const [selectedContacts, setSelectedContacts] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [loading, setLoading] = useState(false);

  const availableTags = ['customer', 'lead', 'prospect', 'vip', 'newsletter'];
  const sampleContacts = [
    { id: '1', name: 'John Smith', phone: '+1234567890', tags: ['customer', 'vip'] },
    { id: '2', name: 'Sarah Johnson', phone: '+1234567891', tags: ['lead'] },
    { id: '3', name: 'Mike Davis', phone: '+1234567892', tags: ['customer'] },
  ];

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/campaigns', {
        title,
        message,
        mediaUrl,
        scheduledTime,
        selectedContacts,
        selectedTags,
      });
      alert('Campaign created successfully!');
      // Reset form
      setTitle('');
      setMessage('');
      setMediaUrl('');
      setScheduledTime('');
      setSelectedContacts([]);
      setSelectedTags([]);
      setStep(1);
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to create campaign');
    } finally {
      setLoading(false);
    }
  };

  const insertVariable = (variable) => {
    setMessage(message + `{{${variable}}}`);
  };

  return (
    <DashboardLayout currentPage="Campaigns">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">📝 Campaign Builder</h2>
            <p className="text-gray-600 mt-1">Create and schedule your WhatsApp campaigns</p>
          </div>
          <a href="/campaigns/list" className="text-green-600 hover:text-green-700 font-medium">
            View All Campaigns
          </a>
        </div>

        {/* Progress Steps */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-8">
            {[
              { number: 1, title: 'Content', desc: 'Message & Media' },
              { number: 2, title: 'Audience', desc: 'Select Recipients' },
              { number: 3, title: 'Schedule', desc: 'Timing & Review' }
            ].map((stepItem, index) => (
              <div key={stepItem.number} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step >= stepItem.number 
                      ? 'bg-green-600 text-white' 
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {step > stepItem.number ? '✓' : stepItem.number}
                  </div>
                  <div className="text-center mt-2">
                    <p className="text-sm font-medium text-gray-900">{stepItem.title}</p>
                    <p className="text-xs text-gray-500">{stepItem.desc}</p>
                  </div>
                </div>
                {index < 2 && (
                  <div className={`flex-1 h-px mx-4 ${
                    step > stepItem.number ? 'bg-green-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            {/* Step 1: Content */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Campaign Title
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="e.g., Summer Sale 2025"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Message Content
                    </label>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-500">Variables:</span>
                      {['name', 'phone', 'company'].map(variable => (
                        <button
                          key={variable}
                          type="button"
                          onClick={() => insertVariable(variable)}
                          className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium hover:bg-blue-200"
                        >
                          {variable}
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    rows={6}
                    placeholder="Hi {{name}}, we have an exciting offer for you..."
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    required
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Character count: {message.length}/4096
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Media Attachment (Optional)
                  </label>
                  <div className="flex items-center space-x-4">
                    <input
                      type="url"
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      placeholder="https://example.com/image.jpg"
                      value={mediaUrl}
                      onChange={e => setMediaUrl(e.target.value)}
                    />
                    <button
                      type="button"
                      className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium"
                    >
                      📎 Upload File
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Supported formats: JPG, PNG, PDF, MP4 (max 16MB)
                  </p>
                </div>

                {/* Message Preview */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-3">📱 Preview</h4>
                  <div className="bg-white rounded-lg p-3 border max-w-sm">
                    <div className="text-sm text-gray-900 whitespace-pre-wrap">
                      {message.replace(/\{\{name\}\}/g, 'John Smith').replace(/\{\{phone\}\}/g, '+1234567890') || 'Your message will appear here...'}
                    </div>
                    {mediaUrl && (
                      <div className="mt-2 p-2 bg-gray-100 rounded text-xs text-gray-600">
                        📎 Media attachment
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Audience Selection */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Select Your Audience</h3>
                  
                  {/* Tag Selection */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Filter by Tags
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {availableTags.map(tag => (
                        <label key={tag} className="flex items-center">
                          <input
                            type="checkbox"
                            className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                            checked={selectedTags.includes(tag)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedTags([...selectedTags, tag]);
                              } else {
                                setSelectedTags(selectedTags.filter(t => t !== tag));
                              }
                            }}
                          />
                          <span className="ml-2 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                            #{tag}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Contact List */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="block text-sm font-medium text-gray-700">
                        Available Contacts ({sampleContacts.length})
                      </label>
                      <button
                        type="button"
                        className="text-sm text-green-600 hover:text-green-700 font-medium"
                        onClick={() => setSelectedContacts(sampleContacts.map(c => c.id))}
                      >
                        Select All
                      </button>
                    </div>
                    <div className="bg-gray-50 rounded-lg max-h-64 overflow-y-auto">
                      {sampleContacts.map(contact => (
                        <label key={contact.id} className="flex items-center p-3 hover:bg-gray-100 cursor-pointer">
                          <input
                            type="checkbox"
                            className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                            checked={selectedContacts.includes(contact.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedContacts([...selectedContacts, contact.id]);
                              } else {
                                setSelectedContacts(selectedContacts.filter(id => id !== contact.id));
                              }
                            }}
                          />
                          <div className="ml-3 flex-1">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-sm font-medium text-gray-900">{contact.name}</p>
                                <p className="text-xs text-gray-500">{contact.phone}</p>
                              </div>
                              <div className="flex space-x-1">
                                {contact.tags.map(tag => (
                                  <span key={tag} className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
                                    #{tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center">
                      <span className="text-blue-600 text-lg mr-2">ℹ️</span>
                      <div>
                        <p className="text-sm font-medium text-blue-900">
                          Selected: {selectedContacts.length} contacts
                        </p>
                        <p className="text-xs text-blue-700">
                          Your message will be sent to {selectedContacts.length} recipients
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Schedule & Review */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Schedule & Review</h3>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Scheduling */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Schedule Campaign
                      </label>
                      <div className="space-y-3">
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="schedule"
                            className="text-green-600 focus:ring-green-500"
                            defaultChecked
                          />
                          <span className="ml-2 text-sm text-gray-700">Send immediately</span>
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="schedule"
                            className="text-green-600 focus:ring-green-500"
                          />
                          <span className="ml-2 text-sm text-gray-700">Schedule for later</span>
                        </label>
                      </div>
                      <input
                        type="datetime-local"
                        className="mt-3 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        value={scheduledTime}
                        onChange={e => setScheduledTime(e.target.value)}
                      />
                    </div>

                    {/* Campaign Summary */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-gray-900 mb-3">📋 Campaign Summary</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Title:</span>
                          <span className="font-medium">{title || 'Untitled'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Recipients:</span>
                          <span className="font-medium">{selectedContacts.length} contacts</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Message length:</span>
                          <span className="font-medium">{message.length} characters</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Media:</span>
                          <span className="font-medium">{mediaUrl ? 'Yes' : 'No'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Schedule:</span>
                          <span className="font-medium">{scheduledTime ? 'Scheduled' : 'Immediate'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-8 border-t border-gray-200">
              <button
                type="button"
                onClick={() => setStep(Math.max(1, step - 1))}
                disabled={step === 1}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                ← Previous
              </button>
              
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  className="px-6 py-3 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Save Draft
                </button>
                
                {step < 3 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step + 1)}
                    className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
                  >
                    Next →
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-green-400 font-medium flex items-center"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Creating...
                      </>
                    ) : (
                      <>🚀 Launch Campaign</>
                    )}
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}