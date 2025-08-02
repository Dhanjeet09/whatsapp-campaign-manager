'use client'

import { useState } from 'react'
import { Save, Send, Eye, Upload, Users, MessageSquare, Calendar, Clock, Image, FileText, Smile, Plus, X, ChevronDown } from 'lucide-react'
import DashboardLayout from '@/components/DashboardLayout'

export default function NewCampaign() {
  const [currentStep, setCurrentStep] = useState(1)
  const [campaignData, setCampaignData] = useState({
    name: '',
    description: '',
    type: 'broadcast',
    audience: 'all',
    customAudience: [],
    message: {
      type: 'text',
      content: '',
      media: null,
      buttons: []
    },
    scheduling: {
      type: 'now',
      date: '',
      time: '',
      timezone: 'America/New_York'
    },
    settings: {
      trackClicks: true,
      trackOpens: true,
      allowReplies: true
    }
  })

  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const [previewMode, setPreviewMode] = useState(false)

  const steps = [
    { id: 1, name: 'Campaign Details', icon: FileText },
    { id: 2, name: 'Audience Selection', icon: Users },
    { id: 3, name: 'Message Content', icon: MessageSquare },
    { id: 4, name: 'Schedule & Settings', icon: Calendar },
    { id: 5, name: 'Review & Send', icon: Send }
  ]

  const emojis = ['😊', '👋', '🎉', '💪', '🔥', '💯', '❤️', '👍', '✨', '🚀', '💝', '🌟']

  const handleInputChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      setCampaignData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }))
    } else {
      setCampaignData(prev => ({
        ...prev,
        [field]: value
      }))
    }
  }

  const addButton = () => {
    setCampaignData(prev => ({
      ...prev,
      message: {
        ...prev.message,
        buttons: [...prev.message.buttons, { text: '', action: 'url', value: '' }]
      }
    }))
  }

  const removeButton = (index) => {
    setCampaignData(prev => ({
      ...prev,
      message: {
        ...prev.message,
        buttons: prev.message.buttons.filter((_, i) => i !== index)
      }
    }))
  }

  const updateButton = (index, field, value) => {
    setCampaignData(prev => ({
      ...prev,
      message: {
        ...prev.message,
        buttons: prev.message.buttons.map((button, i) => 
          i === index ? { ...button, [field]: value } : button
        )
      }
    }))
  }

  const addEmoji = (emoji) => {
    setCampaignData(prev => ({
      ...prev,
      message: {
        ...prev.message,
        content: prev.message.content + emoji
      }
    }))
    setShowEmojiPicker(false)
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Campaign Name *
              </label>
              <input
                type="text"
                value={campaignData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Enter campaign name"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                rows={3}
                value={campaignData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Describe your campaign (optional)"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Campaign Type
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div
                  onClick={() => handleInputChange('type', 'broadcast')}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    campaignData.type === 'broadcast'
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <MessageSquare className={`h-6 w-6 ${
                      campaignData.type === 'broadcast' ? 'text-green-600' : 'text-gray-400'
                    }`} />
                    <div>
                      <h3 className="font-medium text-gray-900">Broadcast</h3>
                      <p className="text-sm text-gray-500">Send to multiple contacts</p>
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => handleInputChange('type', 'sequence')}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    campaignData.type === 'sequence'
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Clock className={`h-6 w-6 ${
                      campaignData.type === 'sequence' ? 'text-green-600' : 'text-gray-400'
                    }`} />
                    <div>
                      <h3 className="font-medium text-gray-900">Sequence</h3>
                      <p className="text-sm text-gray-500">Automated message series</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Audience
              </label>
              <div className="space-y-3">
                <div
                  onClick={() => handleInputChange('audience', 'all')}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    campaignData.audience === 'all'
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Users className={`h-5 w-5 ${
                      campaignData.audience === 'all' ? 'text-green-600' : 'text-gray-400'
                    }`} />
                    <div>
                      <h3 className="font-medium text-gray-900">All Contacts</h3>
                      <p className="text-sm text-gray-500">Send to all your contacts</p>
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => handleInputChange('audience', 'segment')}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    campaignData.audience === 'segment'
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Users className={`h-5 w-5 ${
                      campaignData.audience === 'segment' ? 'text-green-600' : 'text-gray-400'
                    }`} />
                    <div>
                      <h3 className="font-medium text-gray-900">Custom Segment</h3>
                      <p className="text-sm text-gray-500">Select specific contacts or groups</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {campaignData.audience === 'segment' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Contacts
                </label>
                <div className="border border-gray-300 rounded-md p-3 max-h-40 overflow-y-auto">
                  <div className="space-y-2">
                    {['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Wilson'].map((contact) => (
                      <label key={contact} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                        />
                        <span className="text-sm text-gray-700">{contact}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message Type
              </label>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleInputChange('message.type', 'text')}
                  className={`px-4 py-2 rounded-md text-sm font-medium ${
                    campaignData.message.type === 'text'
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <FileText className="h-4 w-4 inline mr-2" />
                  Text
                </button>
                <button
                  onClick={() => handleInputChange('message.type', 'image')}
                  className={`px-4 py-2 rounded-md text-sm font-medium ${
                    campaignData.message.type === 'image'
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Image className="h-4 w-4 inline mr-2" />
                  Image
                </button>
              </div>
            </div>

            {campaignData.message.type === 'image' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Image
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">
                    Drag and drop an image, or click to browse
                  </p>
                  <input type="file" accept="image/*" className="hidden" />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message Content
              </label>
              <div className="relative">
                <textarea
                  rows={4}
                  value={campaignData.message.content}
                  onChange={(e) => handleInputChange('message.content', e.target.value)}
                  placeholder="Enter your message..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
                <button
                  onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                  className="absolute bottom-3 right-3 p-1 text-gray-400 hover:text-gray-600"
                >
                  <Smile className="h-5 w-5" />
                </button>
                
                {showEmojiPicker && (
                  <div className="absolute bottom-12 right-0 bg-white border border-gray-200 rounded-lg shadow-lg p-3 z-10">
                    <div className="grid grid-cols-6 gap-2">
                      {emojis.map((emoji) => (
                        <button
                          key={emoji}
                          onClick={() => addEmoji(emoji)}
                          className="p-2 hover:bg-gray-100 rounded text-lg"
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="block text-sm font-medium text-gray-700">
                  Action Buttons
                </label>
                <button
                  onClick={addButton}
                  className="flex items-center space-x-1 text-sm text-green-600 hover:text-green-700"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Button</span>
                </button>
              </div>

              {campaignData.message.buttons.map((button, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 mb-3">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-medium text-gray-700">Button {index + 1}</h4>
                    <button
                      onClick={() => removeButton(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <input
                      type="text"
                      placeholder="Button text"
                      value={button.text}
                      onChange={(e) => updateButton(index, 'text', e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                    
                    <select
                      value={button.action}
                      onChange={(e) => updateButton(index, 'action', e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    >
                      <option value="url">URL</option>
                      <option value="phone">Phone Call</option>
                      <option value="text">Quick Reply</option>
                    </select>
                    
                    <input
                      type="text"
                      placeholder={button.action === 'url' ? 'https://...' : button.action === 'phone' ? '+1234567890' : 'Reply text'}
                      value={button.value}
                      onChange={(e) => updateButton(index, 'value', e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Schedule
              </label>
              <div className="space-y-3">
                <div
                  onClick={() => handleInputChange('scheduling.type', 'now')}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    campaignData.scheduling.type === 'now'
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Send className={`h-5 w-5 ${
                      campaignData.scheduling.type === 'now' ? 'text-green-600' : 'text-gray-400'
                    }`} />
                    <div>
                      <h3 className="font-medium text-gray-900">Send Now</h3>
                      <p className="text-sm text-gray-500">Send immediately after review</p>
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => handleInputChange('scheduling.type', 'scheduled')}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    campaignData.scheduling.type === 'scheduled'
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Calendar className={`h-5 w-5 ${
                      campaignData.scheduling.type === 'scheduled' ? 'text-green-600' : 'text-gray-400'
                    }`} />
                    <div>
                      <h3 className="font-medium text-gray-900">Schedule for Later</h3>
                      <p className="text-sm text-gray-500">Choose a specific date and time</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {campaignData.scheduling.type === 'scheduled' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    value={campaignData.scheduling.date}
                    onChange={(e) => handleInputChange('scheduling.date', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Time
                  </label>
                  <input
                    type="time"
                    value={campaignData.scheduling.time}
                    onChange={(e) => handleInputChange('scheduling.time', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4">
                Campaign Settings
              </label>
              <div className="space-y-3">
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={campaignData.settings.trackClicks}
                    onChange={(e) => handleInputChange('settings.trackClicks', e.target.checked)}
                    className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                  />
                  <div>
                    <span className="text-sm font-medium text-gray-700">Track Clicks</span>
                    <p className="text-xs text-gray-500">Monitor link clicks in your messages</p>
                  </div>
                </label>

                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={campaignData.settings.trackOpens}
                    onChange={(e) => handleInputChange('settings.trackOpens', e.target.checked)}
                    className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                  />
                  <div>
                    <span className="text-sm font-medium text-gray-700">Track Opens</span>
                    <p className="text-xs text-gray-500">Monitor when messages are read</p>
                  </div>
                </label>

                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={campaignData.settings.allowReplies}
                    onChange={(e) => handleInputChange('settings.allowReplies', e.target.checked)}
                    className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                  />
                  <div>
                    <span className="text-sm font-medium text-gray-700">Allow Replies</span>
                    <p className="text-xs text-gray-500">Let contacts reply to your messages</p>
                  </div>
                </label>
              </div>
            </div>
          </div>
        )

      case 5:
        return (
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Campaign Summary</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-700 mb-2">Campaign Details</h4>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p><span className="font-medium">Name:</span> {campaignData.name || 'Untitled Campaign'}</p>
                    <p><span className="font-medium">Type:</span> {campaignData.type}</p>
                    <p><span className="font-medium">Audience:</span> {campaignData.audience === 'all' ? 'All Contacts' : 'Custom Segment'}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-700 mb-2">Schedule</h4>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p><span className="font-medium">Timing:</span> {campaignData.scheduling.type === 'now' ? 'Send Now' : 'Scheduled'}</p>
                    {campaignData.scheduling.type === 'scheduled' && (
                      <>
                        <p><span className="font-medium">Date:</span> {campaignData.scheduling.date}</p>
                        <p><span className="font-medium">Time:</span> {campaignData.scheduling.time}</p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-700">Message Preview</h4>
                <button
                  onClick={() => setPreviewMode(!previewMode)}
                  className="flex items-center space-x-1 text-sm text-green-600 hover:text-green-700"
                >
                  <Eye className="h-4 w-4" />
                  <span>{previewMode ? 'Hide' : 'Show'} Preview</span>
                </button>
              </div>

              {previewMode && (
                <div className="bg-white border border-gray-200 rounded-lg p-4 max-w-sm">
                  <div className="bg-green-500 text-white p-3 rounded-lg mb-3">
                    <p className="text-sm">{campaignData.message.content || 'Your message will appear here...'}</p>
                  </div>
                  
                  {campaignData.message.buttons.length > 0 && (
                    <div className="space-y-2">
                      {campaignData.message.buttons.map((button, index) => (
                        <button
                          key={index}
                          className="w-full p-2 border border-green-500 text-green-600 rounded text-sm hover:bg-green-50"
                        >
                          {button.text || `Button ${index + 1}`}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )

      default:
        return null
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return campaignData.name.trim() !== ''
      case 2:
        return true
      case 3:
        return campaignData.message.content.trim() !== ''
      case 4:
        return campaignData.scheduling.type === 'now' || 
               (campaignData.scheduling.date && campaignData.scheduling.time)
      case 5:
        return true
      default:
        return false
    }
  }

  return (
    <DashboardLayout currentPage="New Campaign">
    <div className="min-h-screen bg-gray-50">
      <div className=" mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Create New Campaign</h1>
          <p className="text-gray-600">Set up your WhatsApp marketing campaign</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isActive = currentStep === step.id
              const isCompleted = currentStep > step.id
              
              return (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    isActive
                      ? 'border-green-500 bg-green-500 text-white'
                      : isCompleted
                      ? 'border-green-500 bg-green-500 text-white'
                      : 'border-gray-300 bg-white text-gray-400'
                  }`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  
                  <div className="ml-3 hidden sm:block">
                    <p className={`text-sm font-medium ${
                      isActive ? 'text-green-600' : isCompleted ? 'text-green-600' : 'text-gray-500'
                    }`}>
                      {step.name}
                    </p>
                  </div>
                  
                  {index < steps.length - 1 && (
                    <div className={`hidden sm:block w-16 h-0.5 ml-4 ${
                      isCompleted ? 'bg-green-500' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6">
            {renderStepContent()}
          </div>

          {/* Footer Actions */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 rounded-b-lg">
            <div className="flex items-center justify-between">
              <div className="flex space-x-3">
                <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <Save className="h-4 w-4" />
                  <span>Save Draft</span>
                </button>
              </div>

              <div className="flex space-x-3">
                {currentStep > 1 && (
                  <button
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Previous
                  </button>
                )}
                
                {currentStep < 5 ? (
                  <button
                    onClick={() => setCurrentStep(currentStep + 1)}
                    disabled={!canProceed()}
                    className={`px-4 py-2 rounded-md text-sm font-medium ${
                      canProceed()
                        ? 'bg-green-600 text-white hover:bg-green-700'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    Next
                  </button>
                ) : (
                  <button
                    onClick={() => console.log('Campaign data:', campaignData)}
                    className="flex items-center space-x-2 px-6 py-2 bg-green-600 text-white rounded-md text-sm font-medium hover:bg-green-700"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {campaignData.scheduling.type === 'now' ? 'Send Campaign' : 'Schedule Campaign'}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div></DashboardLayout>
  )
}
