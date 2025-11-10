'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import { BookOpen, Search, Clock, Download, Star, Calendar, AlertCircle, Plus } from 'lucide-react'

interface Book {
  id: string
  isbn: string
  title: string
  author: string
  publisher: string
  category: string
  totalCopies: number
  availableCopies: number
  location: string
  isActive: boolean
}

interface LibraryRecord {
  id: string
  issuedAt: string
  dueDate: string
  returnedAt: string
  fine: number
  status: string
  book: Book
}

export default function StudentLibraryPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [myBooks, setMyBooks] = useState<LibraryRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('ALL')

  useEffect(() => {
    fetchLibraryData()
  }, [searchQuery, selectedCategory])

  const fetchLibraryData = async () => {
    try {
      // Mock data for now - replace with actual API call
      const mockBooks: Book[] = [
        {
          id: '1',
          isbn: '978-0134685991',
          title: 'Effective Java',
          author: 'Joshua Bloch',
          publisher: 'Addison-Wesley',
          category: 'Programming',
          totalCopies: 5,
          availableCopies: 2,
          location: 'CS-A-101',
          isActive: true
        },
        {
          id: '2',
          isbn: '978-0321573513',
          title: 'Algorithms',
          author: 'Robert Sedgewick',
          publisher: 'Addison-Wesley',
          category: 'Computer Science',
          totalCopies: 3,
          availableCopies: 1,
          location: 'CS-A-102',
          isActive: true
        },
        {
          id: '3',
          isbn: '978-0262033848',
          title: 'Introduction to Algorithms',
          author: 'Thomas H. Cormen',
          publisher: 'MIT Press',
          category: 'Computer Science',
          totalCopies: 4,
          availableCopies: 0,
          location: 'CS-A-103',
          isActive: true
        }
      ]

      const mockMyBooks: LibraryRecord[] = [
        {
          id: '1',
          issuedAt: '2024-02-01',
          dueDate: '2024-02-15',
          returnedAt: '',
          fine: 0,
          status: 'ISSUED',
          book: mockBooks[0]
        },
        {
          id: '2',
          issuedAt: '2024-01-15',
          dueDate: '2024-01-29',
          returnedAt: '2024-01-28',
          fine: 0,
          status: 'RETURNED',
          book: mockBooks[1]
        }
      ]

      setBooks(mockBooks)
      setMyBooks(mockMyBooks)
    } catch (error) {
      console.error('Error fetching library data:', error)
    } finally {
      setLoading(false)
    }
  }

  const libraryStats = [
    {
      title: 'Books Issued',
      value: myBooks.filter(record => record.status === 'ISSUED').length.toString(),
      icon: BookOpen,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Books Read',
      value: myBooks.filter(record => record.status === 'RETURNED').length.toString(),
      icon: Star,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Overdue Books',
      value: myBooks.filter(record => 
        record.status === 'ISSUED' && new Date(record.dueDate) < new Date()
      ).length.toString(),
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      title: 'Total Fine',
      value: `₹${myBooks.reduce((sum, record) => sum + record.fine, 0)}`,
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ]

  const categories = ['ALL', 'Computer Science', 'Programming', 'Mathematics', 'Physics', 'Electronics']

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'ALL' || book.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const overdueBooks = myBooks.filter(record => 
    record.status === 'ISSUED' && new Date(record.dueDate) < new Date()
  )

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading library data...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-medium">Library Services</h1>
          <p className="text-muted-foreground">
            Search books, manage your issued books, and track reading history
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Reading History
          </Button>
          <Button variant="outline">
            <Calendar className="w-4 h-4 mr-2" />
            Reserve Book
          </Button>
        </div>
      </div>

      {/* Library Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {libraryStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-normal text-gray-500">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-medium">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Overdue Alert */}
      {overdueBooks.length > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center">
              <AlertCircle className="h-5 w-5 text-red-600 mr-3" />
              <div>
                <h3 className="font-normal text-red-800">Overdue Books Alert</h3>
                <p className="text-sm text-red-700">
                  You have {overdueBooks.length} overdue book(s). Please return them to avoid additional fines.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Book Search */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Search className="w-5 h-5 mr-2" />
              Search Books
            </CardTitle>
            <CardDescription>
              Find and reserve books from the library catalog
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex space-x-4">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Search by title, author, or ISBN..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-3 py-2 border border-input rounded-md"
                  />
                </div>
                <select 
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 border border-input rounded-md text-sm"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-3">
                {filteredBooks.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">No books found matching your search</p>
                ) : (
                  filteredBooks.map((book, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <BookOpen className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-normal">{book.title}</h4>
                          <p className="text-sm text-gray-500">by {book.author}</p>
                          <p className="text-xs text-gray-400">
                            {book.publisher} • {book.category} • {book.location}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            book.availableCopies > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {book.availableCopies > 0 ? 'Available' : 'Not Available'}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mb-2">
                          {book.availableCopies}/{book.totalCopies} copies available
                        </p>
                        <Button 
                          size="sm" 
                          disabled={book.availableCopies === 0}
                          className="w-full"
                        >
                          {book.availableCopies > 0 ? 'Issue Book' : 'Reserve'}
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* My Books */}
        <Card>
          <CardHeader>
            <CardTitle>My Books</CardTitle>
            <CardDescription>
              Currently issued and recently returned books
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {myBooks.length === 0 ? (
                <p className="text-center text-gray-500 py-4">No books issued</p>
              ) : (
                myBooks.map((record, index) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-normal text-sm">{record.book.title}</h4>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        record.status === 'ISSUED' ? 'bg-blue-100 text-blue-800' :
                        record.status === 'RETURNED' ? 'bg-green-100 text-green-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {record.status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mb-2">by {record.book.author}</p>
                    <div className="space-y-1 text-xs text-gray-400">
                      <p>Issued: {new Date(record.issuedAt).toLocaleDateString()}</p>
                      <p>Due: {new Date(record.dueDate).toLocaleDateString()}</p>
                      {record.returnedAt && (
                        <p>Returned: {new Date(record.returnedAt).toLocaleDateString()}</p>
                      )}
                      {record.fine > 0 && (
                        <p className="text-red-600">Fine: ₹{record.fine}</p>
                      )}
                    </div>
                    {record.status === 'ISSUED' && (
                      <Button size="sm" className="w-full mt-2" variant="outline">
                        Renew Book
                      </Button>
                    )}
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reading History */}
      <Card>
        <CardHeader>
          <CardTitle>Reading History</CardTitle>
          <CardDescription>
            Your complete library transaction history
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3 font-normal">Book Title</th>
                  <th className="text-left p-3 font-normal">Author</th>
                  <th className="text-left p-3 font-normal">Issue Date</th>
                  <th className="text-left p-3 font-normal">Due Date</th>
                  <th className="text-left p-3 font-normal">Return Date</th>
                  <th className="text-left p-3 font-normal">Fine</th>
                  <th className="text-left p-3 font-normal">Status</th>
                </tr>
              </thead>
              <tbody>
                {myBooks.map((record, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-3 font-normal">{record.book.title}</td>
                    <td className="p-3">{record.book.author}</td>
                    <td className="p-3">{new Date(record.issuedAt).toLocaleDateString()}</td>
                    <td className="p-3">
                      <span className={
                        record.status === 'ISSUED' && new Date(record.dueDate) < new Date() 
                          ? 'text-red-600 font-normal' 
                          : ''
                      }>
                        {new Date(record.dueDate).toLocaleDateString()}
                      </span>
                    </td>
                    <td className="p-3">
                      {record.returnedAt ? new Date(record.returnedAt).toLocaleDateString() : '-'}
                    </td>
                    <td className="p-3">
                      {record.fine > 0 ? (
                        <span className="text-red-600 font-normal">₹{record.fine}</span>
                      ) : (
                        '₹0'
                      )}
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        record.status === 'ISSUED' ? 'bg-blue-100 text-blue-800' :
                        record.status === 'RETURNED' ? 'bg-green-100 text-green-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <Search className="w-8 h-8 mx-auto mb-2 text-blue-600" />
            <h3 className="font-normal">Advanced Search</h3>
            <p className="text-sm text-gray-500 mt-1">Search with filters and categories</p>
            <Button className="mt-3" size="sm">Search</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <Calendar className="w-8 h-8 mx-auto mb-2 text-green-600" />
            <h3 className="font-normal">Book Reservations</h3>
            <p className="text-sm text-gray-500 mt-1">Reserve books for future issue</p>
            <Button className="mt-3" size="sm" variant="outline">Reserve</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <Star className="w-8 h-8 mx-auto mb-2 text-purple-600" />
            <h3 className="font-normal">Reading Recommendations</h3>
            <p className="text-sm text-gray-500 mt-1">Get personalized book suggestions</p>
            <Button className="mt-3" size="sm" variant="outline">View</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
