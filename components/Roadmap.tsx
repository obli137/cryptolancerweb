'use client'

import { motion } from 'framer-motion'
import { Calendar, Rocket, Wallet, Users, Globe } from 'lucide-react'

const Roadmap = () => {
  const milestones = [
    {
      quarter: 'Q4 2025',
      title: 'MVP Ready',
      description: 'Closed beta launch with core smart contract functionality and basic matching system.',
      icon: <Rocket className="w-6 h-6" />,
      status: 'current'
    },
    {
      quarter: 'Q1 2026',
      title: 'Official Launch',
      description: 'Public launch with full marketplace features, user onboarding, and payment processing.',
      icon: <Calendar className="w-6 h-6" />,
      status: 'upcoming'
    },
    {
      quarter: 'Q2 2026',
      title: 'Wallet Integrations',
      description: 'MetaMask, WalletConnect, and other popular wallet integrations for seamless crypto payments.',
      icon: <Wallet className="w-6 h-6" />,
      status: 'upcoming'
    },
    {
      quarter: 'Q3 2026',
      title: 'Community DAO',
      description: 'Launch of decentralized governance allowing users to vote on platform features and policies.',
      icon: <Users className="w-6 h-6" />,
      status: 'upcoming'
    },
    {
      quarter: 'Q4 2026',
      title: 'Fully Autonomous',
      description: 'Complete decentralization with autonomous smart contracts and community-driven development.',
      icon: <Globe className="w-6 h-6" />,
      status: 'upcoming'
    }
  ]

  return (
    <section id="roadmap" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Development <span className="text-gradient">Roadmap</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our journey to revolutionize the freelance industry through blockchain technology.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform md:-translate-x-1/2" />

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full transform md:-translate-x-1/2 z-10" />

                {/* Content Card */}
                <div className={`ml-12 md:ml-0 md:w-5/12 ${
                  index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
                }`}>
                  <div className="card p-6">
                    <div className="flex items-start gap-4">
                      <div className={`p-2 rounded-full ${
                        milestone.status === 'current' 
                          ? 'bg-primary text-white' 
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {milestone.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm font-semibold text-primary">
                            {milestone.quarter}
                          </span>
                          {milestone.status === 'current' && (
                            <span className="px-2 py-1 text-xs bg-primary text-white rounded-full">
                              Current
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          {milestone.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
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
            Be Part of the Future
          </h3>
          <p className="text-gray-600 mb-6">
            Join our community and help shape the future of decentralized work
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

export default Roadmap 