'use client'

import { useState, useEffect } from 'react'

interface ABTestComponentProps {
  testId: string
}

const ABTestComponent = ({ testId }: ABTestComponentProps) => {
  const [variant, setVariant] = useState<'A' | 'B' | null>(null)

  useEffect(() => {
    // Simple A/B test logic - in production you'd use a proper A/B testing service
    const savedVariant = localStorage.getItem(`ab-test-${testId}`)
    
    if (savedVariant && (savedVariant === 'A' || savedVariant === 'B')) {
      setVariant(savedVariant)
    } else {
      const newVariant = Math.random() < 0.5 ? 'A' : 'B'
      setVariant(newVariant)
      localStorage.setItem(`ab-test-${testId}`, newVariant)
    }
  }, [testId])

  const handleClick = () => {
    // Track conversion event
    console.log(`Conversion tracked for variant ${variant} on test ${testId}`)
    
    // In production, you'd send this data to your analytics service
    const event = {
      testId,
      variant,
      timestamp: new Date().toISOString(),
      event: 'click'
    }
    
    console.log('Analytics event:', event)
  }

  if (!variant) {
    return (
      <div className="animate-pulse bg-gray-200 h-12 w-48 rounded-lg mx-auto"></div>
    )
  }

  return (
    <div className={`p-6 rounded-lg border-2 mx-auto max-w-md ${
      variant === 'A' ? 'variant-a' : 'variant-b'
    }`}>
      {variant === 'A' ? (
        <div>
          <h3 className="text-xl font-semibold text-blue-800 mb-3">
            Start Your Free Trial
          </h3>
          <p className="text-blue-600 mb-4">
            Get unlimited access for 30 days. No credit card required.
          </p>
          <button 
            onClick={handleClick}
            className="cta-button-a px-6 py-3 rounded-lg font-semibold w-full transition-colors"
          >
            Try Free for 30 Days
          </button>
        </div>
      ) : (
        <div>
          <h3 className="text-xl font-semibold text-green-800 mb-3">
            Join 10,000+ Happy Users
          </h3>
          <p className="text-green-600 mb-4">
            See why businesses trust our platform for their growth.
          </p>
          <button 
            onClick={handleClick}
            className="cta-button-b px-6 py-3 rounded-lg font-semibold w-full transition-colors"
          >
            Get Started Today
          </button>
        </div>
      )}
      
      <div className="mt-4 text-xs text-gray-500 text-center">
        Test variant: {variant} | Test ID: {testId}
      </div>
    </div>
  )
}

export default ABTestComponent
