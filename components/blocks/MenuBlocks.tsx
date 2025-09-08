import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';
import { 
  Menu, 
  X, 
  ChevronDown, 
  Home, 
  Info, 
  Mail, 
  ShoppingCart,
  User,
  Settings,
  LogOut,
  Search
} from 'lucide-react';

// Menu Block Type 1 - Horizontal Navigation
export function MenuBlock1() {
  const [activeItem, setActiveItem] = useState('home');

  const menuItems = [
    { id: 'home', label: 'Home', icon: <Home className="w-4 h-4" /> },
    { id: 'about', label: 'About', icon: <Info className="w-4 h-4" /> },
    { id: 'services', label: 'Services', icon: <Settings className="w-4 h-4" /> },
    { id: 'contact', label: 'Contact', icon: <Mail className="w-4 h-4" /> }
  ];

  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
            <span className="text-primary-foreground">L</span>
          </div>
          <span>Logo</span>
        </div>
        
        <div className="hidden md:flex items-center gap-1">
          {menuItems.map((item) => (
            <Button
              key={item.id}
              variant={activeItem === item.id ? "default" : "ghost"}
              onClick={() => setActiveItem(item.id)}
              className="flex items-center gap-2"
            >
              {item.icon}
              {item.label}
            </Button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            Sign In
          </Button>
          <Button size="sm">
            Get Started
          </Button>
        </div>
      </div>
    </nav>
  );
}

// Menu Block Type 2 - Mobile Hamburger Menu
export function MenuBlock2() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: 'Home', href: '#', badge: null },
    { label: 'Products', href: '#', badge: 'New' },
    { label: 'Solutions', href: '#', badge: null },
    { label: 'Pricing', href: '#', badge: null },
    { label: 'Resources', href: '#', badge: null },
    { label: 'Support', href: '#', badge: null }
  ];

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded">
            </div>
            <span>Brand</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            {menuItems.map((item, index) => (
              <div key={index} className="relative flex items-center gap-1">
                <a href={item.href} className="text-muted-foreground hover:text-foreground transition-colors">
                  {item.label}
                </a>
                {item.badge && (
                  <Badge variant="secondary" className="text-xs">
                    {item.badge}
                  </Badge>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="hidden lg:flex">
              <Search className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" className="hidden lg:flex">
              Log In
            </Button>
            <Button size="sm" className="hidden lg:flex">
              Sign Up
            </Button>
            
            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4">
            <div className="space-y-1">
              {menuItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="flex items-center justify-between py-2 px-3 rounded-md hover:bg-gray-100"
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <Badge variant="secondary" className="text-xs">
                      {item.badge}
                    </Badge>
                  )}
                </a>
              ))}
              <div className="border-t border-gray-200 mt-4 pt-4 space-y-2">
                <Button variant="outline" className="w-full">
                  Log In
                </Button>
                <Button className="w-full">
                  Sign Up
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

// Menu Block Type 3 - Dropdown Navigation
export function MenuBlock3() {
  const [openDropdown, setOpenDropdown] = useState(null);

  const menuItems = [
    {
      label: 'Products',
      items: [
        { label: 'Web Apps', description: 'Build modern web applications' },
        { label: 'Mobile Apps', description: 'Create native mobile experiences' },
        { label: 'APIs', description: 'Powerful backend services' },
        { label: 'Analytics', description: 'Track and analyze performance' }
      ]
    },
    {
      label: 'Solutions',
      items: [
        { label: 'For Startups', description: 'Scale your growing business' },
        { label: 'For Enterprise', description: 'Enterprise-grade solutions' },
        { label: 'For Agencies', description: 'Tools for creative agencies' },
        { label: 'For Developers', description: 'Developer-focused features' }
      ]
    },
    {
      label: 'Resources',
      items: [
        { label: 'Documentation', description: 'Comprehensive guides' },
        { label: 'Blog', description: 'Latest insights and updates' },
        { label: 'Community', description: 'Connect with other users' },
        { label: 'Support', description: 'Get help when you need it' }
      ]
    }
  ];

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-full">
            </div>
            <span>Company</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((menu, index) => (
              <div
                key={index}
                className="relative"
                onMouseEnter={() => setOpenDropdown(index)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors">
                  {menu.label}
                  <ChevronDown className="w-4 h-4" />
                </button>
                
                {openDropdown === index && (
                  <div className="absolute top-full left-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                    <div className="p-4">
                      <div className="grid gap-3">
                        {menu.items.map((item, itemIndex) => (
                          <a
                            key={itemIndex}
                            href="#"
                            className="block p-3 rounded-md hover:bg-gray-50 transition-colors"
                          >
                            <div className="font-medium text-sm">{item.label}</div>
                            <div className="text-xs text-muted-foreground mt-1">
                              {item.description}
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm">
              <User className="w-4 h-4 mr-2" />
              Account
            </Button>
            <Button size="sm">
              <ShoppingCart className="w-4 h-4 mr-2" />
              Cart (2)
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

// Menu Block Type 4 - Sidebar Navigation
export function MenuBlock4() {
  const [activeSection, setActiveSection] = useState('dashboard');

  const menuSections = [
    {
      title: 'Main',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: <Home className="w-4 h-4" />, count: null },
        { id: 'analytics', label: 'Analytics', icon: <Settings className="w-4 h-4" />, count: null },
        { id: 'messages', label: 'Messages', icon: <Mail className="w-4 h-4" />, count: 5 }
      ]
    },
    {
      title: 'Management',
      items: [
        { id: 'users', label: 'Users', icon: <User className="w-4 h-4" />, count: null },
        { id: 'products', label: 'Products', icon: <ShoppingCart className="w-4 h-4" />, count: 12 },
        { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" />, count: null }
      ]
    }
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-screen">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded">
          </div>
          <span>Dashboard</span>
        </div>
      </div>

      <nav className="p-4">
        {menuSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-6">
            <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-3 px-3">
              {section.title}
            </h3>
            <div className="space-y-1">
              {section.items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-left transition-colors ${
                    activeSection === item.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {item.count && (
                    <Badge variant="secondary" className="text-xs">
                      {item.count}
                    </Badge>
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="border-t border-gray-200 pt-4 mt-8">
          <button className="w-full flex items-center gap-3 px-3 py-2 text-muted-foreground hover:text-red-600 transition-colors">
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </nav>
    </aside>
  );
}