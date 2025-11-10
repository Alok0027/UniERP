'use client'

import { useState, useEffect } from 'react'
import { BookOpen, Search, Calendar, Clock, Download, Filter, Star, User } from 'lucide-react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import Link from 'next/link'

export default function StudentLibraryPage() {
  const [user, setUser] = useState<any>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  useEffect(() => {
    const auth = localStorage.getItem('auth')
    if (auth) {
      const authData = JSON.parse(auth)
      if (authData.isAuthenticated && authData.user.portalType === 'student') {
        setUser(authData.user)
      } else {
        window.location.href = '/student-portal/auth/signin'
      }
    } else {
      window.location.href = '/student-portal/auth/signin'
    }
  }, [])

  const borrowedBooks = [
    {
      title: 'Introduction to Algorithms',
      author: 'Thomas H. Cormen',
      isbn: '978-0262033848',
      borrowDate: '2025-10-15',
      dueDate: '2025-11-15',
      status: 'Active',
      renewals: 1
    },
    {
      title: 'Database System Concepts',
      author: 'Abraham Silberschatz',
      isbn: '978-0078022159',
      borrowDate: '2025-10-20',
      dueDate: '2025-11-20',
      status: 'Due Soon',
      renewals: 0
    },
    {
      title: 'Computer Networks',
      author: 'Andrew S. Tanenbaum',
      isbn: '978-0132126953',
      borrowDate: '2025-09-25',
      dueDate: '2025-11-10',
      status: 'Overdue',
      renewals: 2
    }
  ]

  const availableBooks = [
    {
      title: 'Clean Code',
      author: 'Robert C. Martin',
      isbn: '978-0132350884',
      category: 'Software Engineering',
      availability: 'Available',
      rating: 4.5,
      copies: 3
    },
    {
      title: 'Design Patterns',
      author: 'Gang of Four',
      isbn: '978-0201633612',
      category: 'Software Engineering',
      availability: 'Available',
      rating: 4.8,
      copies: 2
    },
    {
      title: 'Machine Learning Yearning',
      author: 'Andrew Ng',
      isbn: '978-0999579909',
      category: 'Machine Learning',
      availability: 'Reserved',
      rating: 4.6,
      copies: 1
    },
    {
      title: 'Operating System Concepts',
      author: 'Abraham Silberschatz',
      isbn: '978-1118063330',
      category: 'Operating Systems',
      availability: 'Available',
      rating: 4.4,
      copies: 4
    }
  ]

  const recentActivity = [
    { action: 'Borrowed', book: 'Database System Concepts', date: '2025-10-20' },
    { action: 'Returned', book: 'Software Engineering', date: '2025-10-18' },
    { action: 'Reserved', book: 'Machine Learning Yearning', date: '2025-10-15' },
  ]

  const getStatusColor = (status: string) => {
    const colors = {
      'Active': 'bg-green-100 text-green-800',
      'Due Soon': 'bg-yellow-100 text-yellow-800',
      'Overdue': 'bg-red-100 text-red-800',
      'Available': 'bg-green-100 text-green-800',
      'Reserved': 'bg-blue-100 text-blue-800'
    }
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/student-portal/dashboard" className="flex items-center">
                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-medium text-gray-900">Digital Library</h1>
                  <p className="text-sm text-gray-600">Books, E-books & Resources</p>
                </div>
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search books, authors, ISBN..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-64 text-sm"
                />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Library Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Books Borrowed</p>
                  <p className="text-2xl font-medium text-gray-900">3</p>
                </div>
                <BookOpen className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Due This Week</p>
                  <p className="text-2xl font-medium text-yellow-600">1</p>
                </div>
                <Calendar className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Overdue Books</p>
                  <p className="text-2xl font-medium text-red-600">1</p>
                </div>
                <Clock className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Fine Amount</p>
                  <p className="text-2xl font-medium text-red-600">₹150</p>
                </div>
                <Download className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* My Books */}
          <div className="lg:col-span-2">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>My Borrowed Books</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {borrowedBooks.map((book, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{book.title}</h4>
                          <p className="text-sm text-gray-600">by {book.author}</p>
                          <p className="text-xs text-gray-500">ISBN: {book.isbn}</p>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(book.status)}`}>
                          {book.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <div>
                          <p>Borrowed: {book.borrowDate}</p>
                          <p>Due: {book.dueDate}</p>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            Renew ({book.renewals}/3)
                          </Button>
                          <Button size="sm" variant="outline">
                            Return
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Available Books */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Available Books</span>
                  <select 
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="text-sm border border-gray-300 rounded px-2 py-1"
                  >
                    <option value="all">All Categories</option>
                    <option value="software">Software Engineering</option>
                    <option value="ml">Machine Learning</option>
                    <option value="os">Operating Systems</option>
                  </select>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {availableBooks.map((book, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 text-sm">{book.title}</h4>
                          <p className="text-xs text-gray-600">by {book.author}</p>
                          <p className="text-xs text-gray-500">{book.category}</p>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(book.availability)}`}>
                          {book.availability}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-xs text-gray-600">
                          <Star className="h-3 w-3 text-yellow-500 mr-1" />
                          <span>{book.rating}</span>
                          <span className="ml-2">{book.copies} copies</span>
                        </div>
                        <Button size="sm" disabled={book.availability === 'Reserved'}>
                          {book.availability === 'Available' ? 'Borrow' : 'Reserved'}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                      <div className="flex-1">
                        <p className="text-sm font-normal text-gray-900">{activity.action} "{activity.book}"</p>
                        <p className="text-xs text-gray-500">{activity.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full justify-start" variant="outline">
                    <Search className="h-4 w-4 mr-2" />
                    Advanced Search
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <BookOpen className="h-4 w-4 mr-2" />
                    E-book Access
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Research Papers
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <User className="h-4 w-4 mr-2" />
                    Reading History
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Library Hours */}
            <Card>
              <CardHeader>
                <CardTitle>Library Hours</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monday - Friday</span>
                    <span className="font-normal">8:00 AM - 10:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Saturday</span>
                    <span className="font-normal">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sunday</span>
                    <span className="font-normal">10:00 AM - 4:00 PM</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
