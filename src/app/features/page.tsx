import ABTestComponent from '@/components/ABTestComponent'

export default function Features() {
  const features = [
    {
      id: 1,
      title: "Visual Editor",
      description: "Create and modify test variants without any coding knowledge. Our drag-and-drop interface makes A/B testing accessible to everyone.",
      icon: "🎨",
      details: [
        "Point-and-click element editing",
        "Real-time preview",
        "No developer required",
        "WYSIWYG interface"
      ]
    },
    {
      id: 2,
      title: "Real-Time Analytics",
      description: "Monitor your test performance with live data updates, statistical significance calculations, and comprehensive reporting.",
      icon: "📊",
      details: [
        "Live performance metrics",
        "Statistical significance tracking",
        "Custom conversion goals",
        "Automated reporting"
      ]
    },
    {
      id: 3,
      title: "Advanced Targeting",
      description: "Target specific audience segments based on demographics, behavior, traffic source, and custom attributes.",
      icon: "🎯",
      details: [
        "Geographic targeting",
        "Device & browser targeting",
        "Custom audience segments",
        "Behavioral triggers"
      ]
    },
    {
      id: 4,
      title: "Smart Traffic Distribution",
      description: "AI-powered traffic allocation automatically optimizes test distribution for maximum statistical power.",
      icon: "🤖",
      details: [
        "AI-powered optimization",
        "Automatic traffic allocation",
        "Early winner detection",
        "Confidence intervals"
      ]
    },
    {
      id: 5,
      title: "Integration Hub",
      description: "Connect seamlessly with your existing tools through our extensive library of integrations and APIs.",
      icon: "🔌",
      details: [
        "Google Analytics integration",
        "Marketing automation tools",
        "CRM connections",
        "REST API access"
      ]
    },
    {
      id: 6,
      title: "Enterprise Security",
      description: "Bank-level security with SOC 2 compliance, data encryption, and privacy controls to protect your business.",
      icon: "🔒",
      details: [
        "SOC 2 Type II certified",
        "End-to-end encryption",
        "GDPR compliant",
        "Regular security audits"
      ]
    }
  ]

  const benefits = [
    {
      title: "Increase Conversions",
      description: "Optimize every element of your website to maximize conversion rates and revenue.",
      stat: "47% average lift",
      color: "blue"
    },
    {
      title: "Reduce Risk",
      description: "Test changes before full deployment to minimize the risk of negative impact.",
      stat: "95% confidence",
      color: "green"
    },
    {
      title: "Save Time",
      description: "Automated testing and reporting save hours of manual analysis and guesswork.",
      stat: "10x faster insights",
      color: "purple"
    },
    {
      title: "Scale Growth",
      description: "Continuous optimization compound over time to accelerate long-term growth.",
      stat: "2.3x revenue growth",
      color: "orange"
    }
  ]

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="text-center py-16">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
          Powerful Features for
          <span className="block text-blue-600">Smarter Testing</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Everything you need to run sophisticated A/B tests, analyze results,
          and optimize your conversion funnel with confidence.
        </p>
        
        <ABTestComponent testId="features-page-hero" />
      </section>

      {/* Key Benefits */}
      <section className="py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Why Choose Our A/B Testing Platform?
          </h2>
          <p className="text-gray-600 text-lg">
            Proven results that speak for themselves
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center">
              <div className={`w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center bg-${benefit.color}-100`}>
                <div className={`text-2xl font-bold text-${benefit.color}-600`}>
                  {benefit.stat}
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-600">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Detailed Features */}
      <section className="py-20 bg-gray-50 rounded-2xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Complete Testing Suite
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            From simple split tests to complex multivariate experiments,
            our platform has everything you need to optimize your business.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {features.map((feature, index) => (
            <div key={feature.id} className="bg-white p-8 rounded-xl shadow-sm">
              <div className="flex items-start mb-6">
                <div className="text-4xl mr-4">{feature.icon}</div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-lg">
                    {feature.description}
                  </p>
                </div>
              </div>
              
              <div className="space-y-3">
                {feature.details.map((detail, detailIndex) => (
                  <div key={detailIndex} className="flex items-center">
                    <div className="bg-green-100 p-1 rounded-full mr-3">
                      <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-gray-600 text-lg">
            Get started with A/B testing in just a few simple steps
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12">
          <div className="text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-bold text-blue-600">1</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Create Your Test
            </h3>
            <p className="text-gray-600">
              Use our visual editor to create test variants or upload your own designs.
              Define your success metrics and target audience.
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-bold text-green-600">2</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Launch & Monitor
            </h3>
            <p className="text-gray-600">
              Deploy your test with one click and watch real-time results come in.
              Our AI monitors statistical significance automatically.
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-bold text-purple-600">3</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Implement Winners
            </h3>
            <p className="text-gray-600">
              Once a winner is detected, implement the changes permanently
              and start your next optimization project.
            </p>
          </div>
        </div>
      </section>

      {/* Case Study */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-700 text-white rounded-2xl">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">
            Real Results from Real Businesses
          </h2>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 mb-8">
            <blockquote className="text-xl mb-6">
              "We increased our signup rate by 73% in just 6 weeks using their A/B testing platform.
              The insights we gained completely changed how we think about our user experience."
            </blockquote>
            <div className="flex items-center justify-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
                <span className="font-bold">JD</span>
              </div>
              <div>
                <div className="font-semibold">Jessica Davis</div>
                <div className="opacity-80">VP of Growth, TechStartup Inc.</div>
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">73%</div>
              <div className="opacity-80">Increase in signups</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">6 weeks</div>
              <div className="opacity-80">Time to results</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">$2.4M</div>
              <div className="opacity-80">Additional ARR</div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Ready to Start Optimizing?
        </h2>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          Join thousands of businesses who've transformed their growth
          with data-driven A/B testing.
        </p>
        
        <ABTestComponent testId="features-page-bottom-cta" />
        
        <div className="mt-8 text-sm text-gray-500">
          <p>✓ 14-day free trial ✓ No credit card required ✓ Setup in 5 minutes</p>
        </div>
      </section>
    </div>
  )
}
