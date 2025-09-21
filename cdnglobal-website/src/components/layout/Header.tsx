'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Menu, X, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import Image from 'next/image'

const navigation = [
  { name: 'Home', href: '/' },
  {
    name: 'Our Company',
    href: '/about',
    submenu: [
      { name: 'About Us', href: '/about' },
      { name: 'Leadership', href: '/about#leadership' },
      { name: 'EDI Commitment', href: '/about#edi' }
    ]
  },
  {
    name: 'Services',
    href: '/services',
    submenu: [
      { name: 'Tenant Representation', href: '/services/tenant-representation' },
      { name: 'Landlord Representation', href: '/services/landlord-representation' },
      { name: 'Investment Sales', href: '/services/investment-sales' },
      { name: 'Facilities Management', href: '/services/facilities-management' },
      { name: 'Legal & Consulting', href: '/services/legal-consulting' }
    ]
  },
  { name: 'Properties', href: '/properties' },
  { name: 'Insights', href: '/insights' },
  { name: 'Contact', href: '/contact' }
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const handleDropdownToggle = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name)
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ?
         'bg-primary-500/40':
         'bg-primary-500/95 backdrop-blur-md shadow-soft '
      )}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-neutral-100"  >
        <div className="flex justify-between items-center  lg:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <Image src="/images/logo.png" alt="CDN Global Logo" width={150} height={150}></Image>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:space-x-8">
            {navigation.map((item) => (
              <div key={item.name} className="relative">
                {item.submenu ? (
                  <button
                    onClick={() => handleDropdownToggle(item.name)}
                    className="flex items-center space-x-1 text-neutral-100 hover:text-primary-100 px-3 py-2 text-sm font-medium transition-colors"
                  >
                    <span>{item.name}</span>
                    <ChevronDown
                      size={16}
                      className={cn(
                        'transition-transform',
                        activeDropdown === item.name ? 'rotate-180' : ''
                      )}
                    />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className="text-neutral-100 hover:text-primary-200 px-3 py-2 text-sm font-medium transition-colors"
                  >
                    {item.name}
                  </Link>
                )}

                {/* Dropdown Menu */}
                {item.submenu && activeDropdown === item.name && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-md shadow-lg ring-1 ring-neutral-200 py-2">
                    {item.submenu.map((subItem) => (
                      <Link
                        key={subItem.name}
                        href={subItem.href}
                        className="block px-4 py-2 text-sm text-neutral-700 hover:text-primary-500 hover:bg-neutral-50"
                        onClick={() => setActiveDropdown(null)}
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden  lg:flex lg:items-center">
            <button className='bg-white text-primary-500 rounded-2xl p-3 font-bold hover:bg-primary-500 hover:text-white transition-all duration-300 hover:scale-105'>
              <Link href="/contact">Get Started</Link>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={toggleMobileMenu}
              className="p-2 rounded-md text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-neutral-200">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.submenu ? (
                    <div>
                      <button
                        onClick={() => handleDropdownToggle(item.name)}
                        className="flex items-center justify-between w-full text-left px-3 py-2 text-base font-medium text-neutral-700 hover:text-primary-500 hover:bg-neutral-50 rounded-md"
                      >
                        <span>{item.name}</span>
                        <ChevronDown
                          size={16}
                          className={cn(
                            'transition-transform',
                            activeDropdown === item.name ? 'rotate-180' : ''
                          )}
                        />
                      </button>
                      {activeDropdown === item.name && (
                        <div className="pl-4 space-y-1">
                          {item.submenu.map((subItem) => (
                            <Link
                              key={subItem.name}
                              href={subItem.href}
                              className="block px-3 py-2 text-sm text-neutral-600 hover:text-primary-500 hover:bg-neutral-50 rounded-md"
                              onClick={() => {
                                setIsMobileMenuOpen(false)
                                setActiveDropdown(null)
                              }}
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className="block px-3 py-2 text-base font-medium text-neutral-700 hover:text-primary-500 hover:bg-neutral-50 rounded-md"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
              <div className="pt-4">
                <Button asChild className="w-full">
                  <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                    Get Started
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}