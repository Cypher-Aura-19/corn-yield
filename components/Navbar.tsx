'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <div className="w-2 h-2 bg-green-600 rounded-full mr-2"></div>
              <span className="text-xl font-semibold text-gray-900">LOGO</span>
            </div>
          </div>
          <div className="flex items-center space-x-8">
            <Link
              href="/"
              className={`${
                pathname === '/' 
                  ? 'text-gray-900 font-medium' 
                  : 'text-gray-600 hover:text-gray-900'
              } transition-colors`}
            >
              Home
            </Link>
            <Link
              href="/predict"
              className={`${
                pathname === '/predict' 
                  ? 'text-gray-900 font-medium' 
                  : 'text-gray-600 hover:text-gray-900'
              } transition-colors`}
            >
              About
            </Link>
            <Link
              href="/predict"
              className={`${
                pathname === '/predict' 
                  ? 'text-gray-900 font-medium' 
                  : 'text-gray-600 hover:text-gray-900'
              } transition-colors`}
            >
              Team
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
