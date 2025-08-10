'use client'

import { motion } from 'framer-motion'
import { CheckCircle, Shield, Zap, Users } from 'lucide-react'

const About = () => {
  const benefits = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Smart Contract Security',
      description: 'All agreements are executed through immutable smart contracts, ensuring transparency and eliminating disputes.'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Instant Payments',
      description: 'Get paid instantly upon project completion with no waiting periods or hidden fees.'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Global Talent Pool',
      description: 'Access the best talent from around the world without geographical limitations.'
    }
  ]

  const differences = [
    'No platform fees or hidden charges',
    'Transparent work history on blockchain',
    'Instant escrow and payment release',
    'Decentralized dispute resolution',
    'True ownership of your data',
    'Borderless payments in crypto'
  ]

  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Main Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              What is <span className="text-gradient">Cryptolancer</span>?
            </h2>
            
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Cryptolancer is the world's first decentralized talent marketplace powered by blockchain technology. 
              Unlike traditional platforms like Upwork, we eliminate intermediaries and put control back in the hands 
              of freelancers and clients.
            </p>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our smart contracts ensure that every transaction is transparent, traceable, and secure. 
              No more waiting for payments, dealing with platform fees, or worrying about data ownership.
            </p>

            {/* Key Differences */}
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Why Choose Cryptolancer?
              </h3>
              {differences.map((difference, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-gray-700">{difference}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Benefits Cards */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                className="card p-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-start gap-4">
                  <div className="text-primary mt-1">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About 