'use client'

import { useState } from 'react'
import { CreditCard, Download, Calendar, DollarSign, TrendingUp, CheckCircle, AlertCircle, Plus } from 'lucide-react'
import DashboardLayout from '@/components/DashboardLayout'

export default function Billing() {
  const [billingPeriod, setBillingPeriod] = useState('monthly')
  const [showAddCard, setShowAddCard] = useState(false)

  const plans = [
    {
      name: 'Starter',
      price: { monthly: 29, yearly: 290 },
      features: ['Up to 1,000 contacts', '5,000 messages/month', 'Basic templates', 'Email support'],
      current: false
    },
    {
      name: 'Professional',
      price: { monthly: 79, yearly: 790 },
      features: ['Up to 10,000 contacts', '50,000 messages/month', 'Advanced templates', 'Priority support', 'Analytics'],
      current: true
    },
    {
      name: 'Enterprise',
      price: { monthly: 199, yearly: 1990 },
      features: ['Unlimited contacts', 'Unlimited messages', 'Custom integrations', '24/7 phone support', 'White-label'],
      current: false
    }
  ]

  const invoices = [
    { id: 'INV-2024-007', date: '2024-07-01', amount: 79.00, status: 'paid', plan: 'Professional' },
    { id: 'INV-2024-006', date: '2024-06-01', amount: 79.00, status: 'paid', plan: 'Professional' },
    { id: 'INV-2024-005', date: '2024-05-01', amount: 79.00, status: 'paid', plan: 'Professional' },
    { id: 'INV-2024-004', date: '2024-04-01', amount: 79.00, status: 'paid', plan: 'Professional' },
    { id: 'INV-2024-003', date: '2024-03-01', amount: 29.00, status: 'paid', plan: 'Starter' }
  ]

  const usage = {
    messages: { used: 32450, limit: 50000 },
    contacts: { used: 7230, limit: 10000 }
  }

  return (
    <DashboardLayout currentPage="Blilling">
    <div className="min-h-screen bg-gray-50 p-6">
      <div className=" mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Billing & Subscription</h1>
          <p className="text-gray-600">Manage your subscription, billing information, and usage</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Plan */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Current Plan</h2>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                  Active
                </span>
              </div>

              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Professional Plan</h3>
                  <p className="text-gray-600">Perfect for growing businesses</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-gray-900">$79</div>
                  <div className="text-gray-500">/month</div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Up to 10,000 contacts
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  50,000 messages per month
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Advanced templates & analytics
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Priority support
                </div>
              </div>

              <div className="flex space-x-3">
                <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
                  Upgrade Plan
                </button>
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors">
                  Change Plan
                </button>
              </div>

              <div className="mt-4 p-3 bg-blue-50 rounded-md">
                <p className="text-sm text-blue-700">
                  Next billing date: August 1, 2024 • $79.00 will be charged to your default payment method
                </p>
              </div>
            </div>

            {/* Usage Overview */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Usage This Month</h2>
              
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Messages Sent</span>
                    <span className="text-sm text-gray-600">
                      {usage.messages.used.toLocaleString()} / {usage.messages.limit.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(usage.messages.used / usage.messages.limit) * 100}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {Math.round((usage.messages.used / usage.messages.limit) * 100)}% used
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Active Contacts</span>
                    <span className="text-sm text-gray-600">
                      {usage.contacts.used.toLocaleString()} / {usage.contacts.limit.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(usage.contacts.used / usage.contacts.limit) * 100}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {Math.round((usage.contacts.used / usage.contacts.limit) * 100)}% used
                  </p>
                </div>
              </div>

              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-md">
                <div className="flex items-start">
                  <AlertCircle className="w-5 h-5 text-yellow-600 mr-2 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-medium text-yellow-800">Usage Alert</h4>
                    <p className="text-sm text-yellow-700 mt-1">
                      You've used 65% of your monthly message quota. Consider upgrading to avoid overage charges.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Available Plans */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Available Plans</h2>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setBillingPeriod('monthly')}
                    className={`px-3 py-1 text-sm rounded-md transition-colors ${
                      billingPeriod === 'monthly' 
                        ? 'bg-green-100 text-green-800' 
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => setBillingPeriod('yearly')}
                    className={`px-3 py-1 text-sm rounded-md transition-colors ${
                      billingPeriod === 'yearly' 
                        ? 'bg-green-100 text-green-800' 
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Yearly
                    <span className="ml-1 px-1.5 py-0.5 bg-green-100 text-green-800 text-xs rounded">
                      Save 17%
                    </span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {plans.map((plan) => (
                  <div 
                    key={plan.name}
                    className={`border rounded-lg p-4 relative ${
                      plan.current 
                        ? 'border-green-500 bg-green-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {plan.current && (
                      <div className="absolute -top-2 left-4 px-2 py-1 bg-green-500 text-white text-xs rounded">
                        Current Plan
                      </div>
                    )}
                    
                    <div className="text-center mb-4">
                      <h3 className="font-semibold text-gray-900">{plan.name}</h3>
                      <div className="mt-2">
                        <span className="text-2xl font-bold text-gray-900">
                          ${plan.price[billingPeriod]}
                        </span>
                        <span className="text-gray-500">
                          /{billingPeriod === 'monthly' ? 'mo' : 'yr'}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <button 
                      className={`w-full py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                        plan.current
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'bg-green-600 text-white hover:bg-green-700'
                      }`}
                      disabled={plan.current}
                    >
                      {plan.current ? 'Current Plan' : 'Select Plan'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Payment Method */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Payment Method</h2>
                <button 
                  onClick={() => setShowAddCard(!showAddCard)}
                  className="text-green-600 hover:text-green-700 text-sm font-medium"
                >
                  <Plus className="w-4 h-4 inline mr-1" />
                  Add Card
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center p-3 border border-gray-200 rounded-md">
                  <CreditCard className="w-8 h-8 text-gray-400 mr-3" />
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">•••• •••• •••• 4242</div>
                    <div className="text-sm text-gray-500">Expires 12/26</div>
                  </div>
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                    Default
                  </span>
                </div>

                {showAddCard && (
                  <div className="p-4 border border-gray-200 rounded-md bg-gray-50">
                    <h4 className="font-medium text-gray-900 mb-3">Add New Card</h4>
                    <div className="space-y-3">
                      <input
                        type="text"
                        placeholder="Card Number"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        />
                        <input
                          type="text"
                          placeholder="CVC"
                          className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        />
                      </div>
                      <input
                        type="text"
                        placeholder="Cardholder Name"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      />
                      <div className="flex space-x-2">
                        <button className="px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm">
                          Add Card
                        </button>
                        <button 
                          onClick={() => setShowAddCard(false)}
                          className="px-3 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors text-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Billing Address */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Billing Address</h2>
                <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                  Edit
                </button>
              </div>

              <div className="text-sm text-gray-600 space-y-1">
                <div>John Doe</div>
                <div>Digital Marketing Co.</div>
                <div>123 Business Ave</div>
                <div>New York, NY 10001</div>
                <div>United States</div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">This Month</h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <DollarSign className="w-4 h-4 text-green-600 mr-2" />
                    <span className="text-sm text-gray-600">Total Spent</span>
                  </div>
                  <span className="font-semibold text-gray-900">$79.00</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <TrendingUp className="w-4 h-4 text-blue-600 mr-2" />
                    <span className="text-sm text-gray-600">Messages Sent</span>
                  </div>
                  <span className="font-semibold text-gray-900">32,450</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 text-purple-600 mr-2" />
                    <span className="text-sm text-gray-600">Days Left</span>
                  </div>
                  <span className="font-semibold text-gray-900">23</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Invoice History */}
        <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Invoice History</h2>
            <button className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors">
              <Download className="w-4 h-4 mr-2" />
              Download All
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Invoice</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Date</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Plan</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Amount</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Action</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice) => (
                  <tr key={invoice.id} className="border-b border-gray-100">
                    <td className="py-3 px-4 font-mono text-sm">{invoice.id}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {new Date(invoice.date).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4 text-sm">{invoice.plan}</td>
                    <td className="py-3 px-4 text-sm font-medium">${invoice.amount.toFixed(2)}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded capitalize">
                        {invoice.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                        Download
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div></DashboardLayout>
  )
}