'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import { BookOpen, Plus, Search, Edit, Trash2, Eye, Calendar, User, Clock, CheckCircle } from 'lucide-react'

interface Book {
  id: string
  isbn: string
  title: string
  author: string
  category: string
  publisher: string
  publishYear: number
  totalCopies: number
  availableCopies: number
  location: string
  status: 'available' | 'issued' | 'maintenance'
}

interface Issue {
  id: string
  bookId: string
  bookTitle: string
  studentId: string
  studentName: string
  issueDate: string
  dueDate: string
  returnDate?: string
  status: 'issued' | 'returned' | 'overdue'
  fineAmount: number
}

export default function LibraryManagementPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [issues, setIssues] = useState<Issue[]>([])
  const [filteredBooks, setFilteredBooks] = useState<Book[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [activeTab, setActiveTab] = useState<'books' | 'issues'>('books')
  const [showAddModal, setShowAddModal] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const mockBooks: Book[] = [
      {
        id: '1',
        isbn: '978-0134685991',
        title: 'Effective Java',
        author: 'Joshua Bloch',
        category: 'Computer Science',
        publisher: 'Addison-Wesley',
        publishYear: 2018,
        totalCopies: 5,
        availableCopies: 3,
        location: 'CS-A-001',
        status: 'available'
      },
      {
        id: '2',
        isbn: '978-0321573513',
        title: 'Algorithms',
        author: 'Robert Sedgewick',
        category: 'Computer Science',
        publisher: 'Addison-Wesley',
        publishYear: 2011,
        totalCopies: 8,
        availableCopies: 5,
        location: 'CS-A-002',
        status: 'available'
      },
      {
        id: '3',
        isbn: '978-0262033848',
        title: 'Introduction to Algorithms',
        author: 'Thomas H. Cormen',
        category: 'Computer Science',
        publisher: 'MIT Press',
        publishYear: 2009,
        totalCopies: 10,
        availableCopies: 7,
        location: 'CS-A-003',
        status: 'available'
      }
    ]

    const mockIssues: Issue[] = [
      {
        id: '1',
        bookId: '1',
        bookTitle: 'Effective Java',
        studentId: 'STU001',
        studentName: 'Rahul Sharma',
        issueDate: '2024-02-15',
        dueDate: '2024-03-01',
        status: 'issued',
        fineAmount: 0
      },
      {
        id: '2',
        bookId: '2',
        bookTitle: 'Algorithms',
        studentId: 'STU002',
        studentName: 'Priya Patel',
        issueDate: '2024-02-10',
        dueDate: '2024-02-25',
        returnDate: '2024-02-24',
        status: 'returned',
        fineAmount: 0
      }
    ]

    setTimeout(() => {
      setBooks(mockBooks)
      setIssues(mockIssues)
      setFilteredBooks(mockBooks)
      setLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    let filtered = books.filter(book => {
      const matchesSearch = 
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.isbn.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory

      return matchesSearch && matchesCategory
    })

    setFilteredBooks(filtered)
  }, [searchTerm, selectedCategory, books])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-medium text-gray-900 flex items-center">
              <BookOpen className="h-6 w-6 mr-2 text-blue-600" />
              Library Management
            </h1>
            <p className="text-gray-600 mt-1">Manage books, issues, and library operations</p>
          </div>
          {activeTab === 'books' && (
            <Button 
              onClick={() => setShowAddModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Book
            </Button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <div className="flex space-x-4">
          <button
            onClick={() => setActiveTab('books')}
            className={`px-4 py-2 rounded-lg font-normal transition-colors ${
              activeTab === 'books'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            Books Catalog
          </button>
          <button
            onClick={() => setActiveTab('issues')}
            className={`px-4 py-2 rounded-lg font-normal transition-colors ${
              activeTab === 'issues'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            Issue Management
          </button>
        </div>
      </div>

      {activeTab === 'books' && (
        <>
          {/* Filters */}
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search books by title, author, or ISBN..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Categories</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Literature">Literature</option>
              </select>
            </div>
          </div>

          <div className="px-6 py-6">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <Card className="border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Books</p>
                      <p className="text-2xl font-medium text-gray-900">{books.reduce((sum, b) => sum + b.totalCopies, 0)}</p>
                    </div>
                    <BookOpen className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Available</p>
                      <p className="text-2xl font-medium text-green-600">{books.reduce((sum, b) => sum + b.availableCopies, 0)}</p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Issued</p>
                      <p className="text-2xl font-medium text-orange-600">{issues.filter(i => i.status === 'issued').length}</p>
                    </div>
                    <User className="h-8 w-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Overdue</p>
                      <p className="text-2xl font-medium text-red-600">{issues.filter(i => i.status === 'overdue').length}</p>
                    </div>
                    <Clock className="h-8 w-8 text-red-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Books Table */}
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900">
                  Books Catalog ({filteredBooks.length} of {books.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-normal text-gray-900">Book Details</th>
                        <th className="text-left py-3 px-4 font-normal text-gray-900">Author</th>
                        <th className="text-left py-3 px-4 font-normal text-gray-900">Category</th>
                        <th className="text-left py-3 px-4 font-normal text-gray-900">Availability</th>
                        <th className="text-left py-3 px-4 font-normal text-gray-900">Location</th>
                        <th className="text-left py-3 px-4 font-normal text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredBooks.map((book) => (
                        <tr key={book.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4 px-4">
                            <div>
                              <div className="font-normal text-gray-900">{book.title}</div>
                              <div className="text-sm text-gray-600">ISBN: {book.isbn}</div>
                              <div className="text-sm text-gray-600">{book.publisher} ({book.publishYear})</div>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="text-gray-900">{book.author}</div>
                          </td>
                          <td className="py-4 px-4">
                            <span className="px-2 py-1 rounded-full text-xs font-normal bg-blue-100 text-blue-800">
                              {book.category}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <div>
                              <div className="text-gray-900">{book.availableCopies}/{book.totalCopies}</div>
                              <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                                <div 
                                  className="bg-green-600 h-2 rounded-full"
                                  style={{ width: `${(book.availableCopies / book.totalCopies) * 100}%` }}
                                ></div>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="text-gray-900 font-mono text-sm">{book.location}</div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex space-x-2">
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-gray-300 text-gray-700 hover:bg-gray-50"
                              >
                                <Edit className="h-3 w-3" />
                              </Button>
                              <Button
                                size="sm"
                                className="bg-blue-600 hover:bg-blue-700 text-white"
                              >
                                Issue
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}

      {activeTab === 'issues' && (
        <div className="px-6 py-6">
          {/* Issues Table */}
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-gray-900">Book Issues</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Book</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Student</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Issue Date</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Due Date</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Status</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {issues.map((issue) => (
                      <tr key={issue.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div className="font-normal text-gray-900">{issue.bookTitle}</div>
                        </td>
                        <td className="py-4 px-4">
                          <div>
                            <div className="font-normal text-gray-900">{issue.studentName}</div>
                            <div className="text-sm text-gray-600">{issue.studentId}</div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-gray-900">{new Date(issue.issueDate).toLocaleDateString()}</div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-gray-900">{new Date(issue.dueDate).toLocaleDateString()}</div>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-normal ${
                            issue.status === 'returned' ? 'text-green-600 bg-green-100' :
                            issue.status === 'overdue' ? 'text-red-600 bg-red-100' :
                            'text-yellow-600 bg-yellow-100'
                          }`}>
                            {issue.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          {issue.status === 'issued' && (
                            <Button
                              size="sm"
                              className="bg-green-600 hover:bg-green-700 text-white"
                            >
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Return
                            </Button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
