'use client'

import { motion } from 'framer-motion'
import { UserPlus, Search, FileText, CheckCircle, CreditCard } from 'lucide-react'

const HowItWorks = () => {
  const steps = [
    {
      icon: <UserPlus className="w-8 h-8" />,
      title: 'Create Profile',
      description: 'Set up your professional profile with skills, portfolio, and blockchain wallet address.',
      color: 'bg-blue-500'
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: 'Get Matched',
      description: 'Our AI matches you with companies based on skills, experience, and project requirements.',
      color: 'bg-green-500'
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'Sign Smart Contract',
      description: 'Review and sign the smart contract that defines project scope, timeline, and payment terms.',
      color: 'bg-purple-500'
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: 'Deliver Work',
      description: 'Complete your project milestones and submit deliverables through the platform.',
      color: 'bg-orange-500'
    },
    {
      icon: <CreditCard className="w-8 h-8" />,
      title: 'Get Paid',
      description: 'Receive instant payment in crypto upon project completion, traceable on the blockchain.',
      color: 'bg-primary'
    }
  ]

  return (
    <section id="how-it-works" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Getting started with Cryptolancer is simple. Follow these five steps to begin your 
            decentralized freelance journey.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Step Number */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">
                {index + 1}
              </div>

              {/* Step Card */}
              <div className="card p-6 h-full">
                <div className="text-center">
                  <div className={`inline-flex p-3 rounded-full text-white mb-4 ${step.color}`}>
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gray-300 transform -translate-y-1/2" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Get Started?
          </h3>
          <p className="text-gray-600 mb-6">
            Join thousands of freelancers and companies already using Cryptolancer
          </p>
          <motion.button
            className="btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Join the Waitlist
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default HowItWorks 