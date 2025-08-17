'use client'

import { Heart } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Your Name</h3>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            全栈开发者，专注于创造优秀的数字体验。如果您有任何问题或想要合作，
            请随时联系我。
          </p>
          
          <div className="flex justify-center space-x-6 mb-8">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-200"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-200"
            >
              LinkedIn
            </a>
            <a
              href="mailto:your.email@example.com"
              className="text-gray-400 hover:text-white transition-colors duration-200"
            >
              邮箱
            </a>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-400 text-sm">
              © 2024 Your Name. 用{' '}
              <Heart size={14} className="inline text-red-500" />
              {' '}和 Next.js 构建
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
