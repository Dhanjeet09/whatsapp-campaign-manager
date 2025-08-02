import Image from 'next/image';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                WCM
              </div>
              <span className="text-xl font-semibold text-gray-900">WhatsApp Campaign Manager</span>
            </div>
            <div className="flex items-center space-x-4">
              <a href="/login" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
                Sign In
              </a>
              <a href="/register" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                Get Started
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6">
              📢 New: Real-time delivery tracking with webhooks
            </div>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Scale Your WhatsApp 
            <span className="text-green-600"> Campaigns</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Professional WhatsApp Business platform to schedule, manage, and analyze 
            bulk messaging campaigns with enterprise-grade reliability.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a href="/register" className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105 shadow-lg shadow-green-600/25">
              Start Free Trial
            </a>
            <a href="#features" className="border border-gray-300 hover:border-gray-400 text-gray-700 px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:bg-gray-50">
              View Features
            </a>
          </div>

          {/* Demo/Preview Image Placeholder */}
          <div className="relative mx-auto max-w-5xl">
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-8">
              <div className="bg-gray-100 rounded-xl h-80 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    📊
                  </div>
                  <p className="text-gray-600 font-medium">Dashboard Preview</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything you need to succeed
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built for marketing teams, agencies, and businesses who need reliable WhatsApp automation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon="📊"
              title="Real-time Analytics"
              description="Track delivery rates, engagement metrics, and campaign performance with live dashboards and detailed reports."
              color="bg-blue-50 text-blue-600"
            />
            <FeatureCard
              icon="🚀"
              title="Smart Campaign Builder"
              description="Create personalized campaigns with dynamic content, file attachments, and intelligent scheduling across time zones."
              color="bg-green-50 text-green-600"
            />
            <FeatureCard
              icon="📋"
              title="Contact Management"
              description="Import contacts via CSV, organize with tags, and segment audiences for targeted messaging campaigns."
              color="bg-purple-50 text-purple-600"
            />
            <FeatureCard
              icon="⚡"
              title="Webhook Integration"
              description="Real-time delivery notifications and status updates directly from WhatsApp Business API webhooks."
              color="bg-orange-50 text-orange-600"
            />
            <FeatureCard
              icon="🔒"
              title="Enterprise Security"
              description="Role-based access control, encrypted data storage, and compliance with data protection regulations."
              color="bg-red-50 text-red-600"
            />
            <FeatureCard
              icon="📱"
              title="Mobile Optimized"
              description="Fully responsive design that works perfectly on desktop, tablet, and mobile devices for on-the-go management."
              color="bg-teal-50 text-teal-600"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to scale your WhatsApp marketing?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Join thousands of businesses using our platform to reach customers effectively
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/register" className="bg-white text-green-600 hover:bg-gray-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all">
              Start Your Free Trial
            </a>
            <a href="/login" className="border border-green-400 hover:bg-green-500 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all">
              Sign In
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center text-white font-bold">
                WCM
              </div>
              <span className="font-semibold">WhatsApp Campaign Manager</span>
            </div>
            <p className="text-sm text-gray-400">
              © 2025 WhatsApp Campaign Manager. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, color }) {
  return (
    <div className="bg-white p-8 rounded-2xl border border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center text-2xl mb-4`}>
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}