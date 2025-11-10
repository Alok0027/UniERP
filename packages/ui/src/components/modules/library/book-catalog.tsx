'use client'

import React, { useState } from 'react'
import { Plus, Search, Filter, Edit, Trash2, BookOpen, Scan, Download, Upload } from 'lucide-react'
import { Button } from '../../ui/button'
import { Input } from '../../ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../ui/dialog'
import { Textarea } from '../../ui/textarea'
import { cn } from '../../../lib/utils'

interface Book {
  id: string
  isbn: string
  title: string
  author: string
  publisher: string
  category: string
  edition: string
  publicationYear: number
  totalCopies: number
  availableCopies: number
  location: string
  price: number
  language: string
  description?: string
  coverImage?: string
  tags: string[]
  addedDate: Date
  lastUpdated: Date
}

interface BookCatalogProps {
  books?: Book[]
  onAddBook?: (book: Omit<Book, 'id' | 'addedDate' | 'lastUpdated'>) => void
  onEditBook?: (id: string, book: Partial<Book>) => void
  onDeleteBook?: (id: string) => void
  onScanISBN?: () => void
  className?: string
}

export function BookCatalog({ 
  books = [], 
  onAddBook,
  onEditBook,
  onDeleteBook,
  onScanISBN,
  className 
}: BookCatalogProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')
  const [filterAvailability, setFilterAvailability] = useState('all')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingBook, setEditingBook] = useState<Book | null>(null)

  // New book form state
  const [newBook, setNewBook] = useState({
    isbn: '',
    title: '',
    author: '',
    publisher: '',
    category: '',
    edition: '',
    publicationYear: new Date().getFullYear(),
    totalCopies: 1,
    availableCopies: 1,
    location: '',
    price: 0,
    language: 'English',
    description: '',
    tags: [] as string[]
  })

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.isbn.includes(searchTerm)
    const matchesCategory = filterCategory === 'all' || book.category === filterCategory
    const matchesAvailability = filterAvailability === 'all' || 
                               (filterAvailability === 'available' && book.availableCopies > 0) ||
                               (filterAvailability === 'unavailable' && book.availableCopies === 0)
    
    return matchesSearch && matchesCategory && matchesAvailability
  })

  const categories = [...new Set(books.map(book => book.category))]

  const handleAddBook = () => {
    if (newBook.title.trim() && newBook.author.trim()) {
      onAddBook?.({
        ...newBook,
        tags: newBook.tags.filter(tag => tag.trim() !== '')
      })
      setNewBook({
        isbn: '',
        title: '',
        author: '',
        publisher: '',
        category: '',
        edition: '',
        publicationYear: new Date().getFullYear(),
        totalCopies: 1,
        availableCopies: 1,
        location: '',
        price: 0,
        language: 'English',
        description: '',
        tags: []
      })
      setIsAddDialogOpen(false)
    }
  }

  const getAvailabilityColor = (available: number, total: number) => {
    const ratio = available / total
    if (ratio === 0) return 'bg-red-100 text-red-800'
    if (ratio < 0.3) return 'bg-yellow-100 text-yellow-800'
    return 'bg-green-100 text-green-800'
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">Book Catalog</h2>
          <p className="text-gray-600">Manage library book collection and inventory</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={onScanISBN}>
            <Scan className="h-4 w-4 mr-2" />
            Scan ISBN
          </Button>
          <Button variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Import Books
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Book
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Book</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-normal">ISBN</label>
                    <Input
                      value={newBook.isbn}
                      onChange={(e) => setNewBook(prev => ({ ...prev, isbn: e.target.value }))}
                      placeholder="Enter ISBN"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-normal">Language</label>
                    <Select value={newBook.language} onValueChange={(value) => 
                      setNewBook(prev => ({ ...prev, language: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="English">English</SelectItem>
                        <SelectItem value="Hindi">Hindi</SelectItem>
                        <SelectItem value="Regional">Regional</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-normal">Title *</label>
                  <Input
                    value={newBook.title}
                    onChange={(e) => setNewBook(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Enter book title"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-normal">Author *</label>
                    <Input
                      value={newBook.author}
                      onChange={(e) => setNewBook(prev => ({ ...prev, author: e.target.value }))}
                      placeholder="Enter author name"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-normal">Publisher</label>
                    <Input
                      value={newBook.publisher}
                      onChange={(e) => setNewBook(prev => ({ ...prev, publisher: e.target.value }))}
                      placeholder="Enter publisher"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-normal">Category</label>
                    <Input
                      value={newBook.category}
                      onChange={(e) => setNewBook(prev => ({ ...prev, category: e.target.value }))}
                      placeholder="e.g., Science, Literature"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-normal">Edition</label>
                    <Input
                      value={newBook.edition}
                      onChange={(e) => setNewBook(prev => ({ ...prev, edition: e.target.value }))}
                      placeholder="e.g., 1st, 2nd"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-normal">Publication Year</label>
                    <Input
                      type="number"
                      value={newBook.publicationYear}
                      onChange={(e) => setNewBook(prev => ({ ...prev, publicationYear: parseInt(e.target.value) || new Date().getFullYear() }))}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-normal">Total Copies</label>
                    <Input
                      type="number"
                      value={newBook.totalCopies}
                      onChange={(e) => {
                        const total = parseInt(e.target.value) || 1
                        setNewBook(prev => ({ 
                          ...prev, 
                          totalCopies: total,
                          availableCopies: Math.min(prev.availableCopies, total)
                        }))
                      }}
                      min="1"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-normal">Available Copies</label>
                    <Input
                      type="number"
                      value={newBook.availableCopies}
                      onChange={(e) => setNewBook(prev => ({ 
                        ...prev, 
                        availableCopies: Math.min(parseInt(e.target.value) || 1, prev.totalCopies)
                      }))}
                      min="0"
                      max={newBook.totalCopies}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-normal">Price (₹)</label>
                    <Input
                      type="number"
                      value={newBook.price}
                      onChange={(e) => setNewBook(prev => ({ ...prev, price: parseFloat(e.target.value) || 0 }))}
                      min="0"
                      step="0.01"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-normal">Location</label>
                  <Input
                    value={newBook.location}
                    onChange={(e) => setNewBook(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="e.g., Shelf A-1, Section B"
                  />
                </div>

                <div>
                  <label className="text-sm font-normal">Description</label>
                  <Textarea
                    value={newBook.description}
                    onChange={(e) => setNewBook(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Brief description of the book"
                    rows={3}
                  />
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddBook}>
                    Add Book
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Total Books</p>
                <p className="text-2xl font-medium">{books.length}</p>
              </div>
              <BookOpen className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Total Copies</p>
                <p className="text-2xl font-medium">{books.reduce((acc, book) => acc + book.totalCopies, 0)}</p>
              </div>
              <BookOpen className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Available</p>
                <p className="text-2xl font-medium text-green-600">{books.reduce((acc, book) => acc + book.availableCopies, 0)}</p>
              </div>
              <BookOpen className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Issued</p>
                <p className="text-2xl font-medium text-orange-600">
                  {books.reduce((acc, book) => acc + (book.totalCopies - book.availableCopies), 0)}
                </p>
              </div>
              <BookOpen className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by title, author, or ISBN..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterAvailability} onValueChange={setFilterAvailability}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Availability" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Books</SelectItem>
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="unavailable">Out of Stock</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Books Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBooks.map((book) => (
          <Card key={book.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-1 line-clamp-2">{book.title}</h3>
                  <p className="text-gray-600 text-sm mb-2">by {book.author}</p>
                  <div className="flex flex-wrap gap-1 mb-2">
                    <Badge variant="outline">{book.category}</Badge>
                    <Badge className={getAvailabilityColor(book.availableCopies, book.totalCopies)}>
                      {book.availableCopies}/{book.totalCopies} available
                    </Badge>
                  </div>
                </div>
                <div className="flex gap-1 ml-2">
                  <Button size="sm" variant="outline" onClick={() => setEditingBook(book)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => onDeleteBook?.(book.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>ISBN:</span>
                  <span className="font-mono">{book.isbn}</span>
                </div>
                <div className="flex justify-between">
                  <span>Publisher:</span>
                  <span>{book.publisher}</span>
                </div>
                <div className="flex justify-between">
                  <span>Edition:</span>
                  <span>{book.edition} ({book.publicationYear})</span>
                </div>
                <div className="flex justify-between">
                  <span>Location:</span>
                  <span>{book.location}</span>
                </div>
                <div className="flex justify-between">
                  <span>Price:</span>
                  <span>₹{book.price.toFixed(2)}</span>
                </div>
              </div>

              {book.description && (
                <p className="text-sm text-gray-600 mt-3 line-clamp-2">{book.description}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-normal text-gray-900 mb-2">No books found</h3>
            <p className="text-gray-500">Try adjusting your search or filters, or add a new book to the catalog.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
