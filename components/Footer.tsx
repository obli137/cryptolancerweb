'use client'

import { motion } from 'framer-motion'
import { Twitter, Linkedin, Github, Mail } from 'lucide-react'
import Image from 'next/image'

const Footer = () => {
  const socialLinks = [
    {
      name: 'Twitter',
      href: '#',
      icon: <Twitter className="w-5 h-5" />
    },
    {
      name: 'LinkedIn',
      href: '#',
      icon: <Linkedin className="w-5 h-5" />
    },
    {
      name: 'GitHub',
      href: '#',
      icon: <Github className="w-5 h-5" />
    },
    {
      name: 'Email',
      href: 'mailto:hello@cryptolancer.com',
      icon: <Mail className="w-5 h-5" />
    }
  ]

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Roadmap', href: '#roadmap' },
    { name: 'Contact', href: '#contact' }
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <motion.div 
              className="flex items-center mb-4"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Image
                src="/logos/logo_01-positivo.png"
                alt="Cryptolancer"
                width={40}
                height={40}
                className="mr-2"
              />
              <span className="text-xl font-bold">Cryptolancer</span>
            </motion.div>
            <p className="text-gray-400 mb-6 max-w-md">
              The future of freelance work. Connect with talent and companies through 
              blockchain-powered smart contracts. Transparent, traceable, and trustless.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  className="p-2 bg-gray-800 rounded-lg text-gray-400 hover:text-white hover:bg-gray-700 transition-all duration-200"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  title={link.name}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <motion.a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-2 text-gray-400">
              <p>hello@cryptolancer.com</p>
              <p>Join our community</p>
              <p>Get early access</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 Cryptolancer. All rights reserved.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer 