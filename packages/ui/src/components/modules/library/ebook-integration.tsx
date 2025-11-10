'use client'

import React, { useState } from 'react'
import { BookOpen, Download, Eye, Search, Filter, Star, Clock, Users, Globe } from 'lucide-react'
import { Button } from '../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Progress } from '../../ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs'
import { cn } from '../../../lib/utils'

interface EBook {
  id: string
  title: string
  author: string
  publisher: string
  isbn: string
  category: string
  language: string
  format: 'pdf' | 'epub' | 'mobi' | 'audiobook'
  fileSize: number
  pages: number
  rating: number
  downloads: number
  views: number
  description: string
  coverUrl?: string
  fileUrl: string
  accessType: 'free' | 'premium' | 'subscription'
  addedDate: Date
  lastAccessed?: Date
}

interface EBookIntegrationProps {
  ebooks?: EBook[]
  onDownload?: (ebookId: string) => void
  onView?: (ebookId: string) => void
  onAddToLibrary?: (ebookId: string) => void
  className?: string
}

export function EBookIntegration({ 
  ebooks = [],
  onDownload,
  onView,
  onAddToLibrary,
  className 
}: EBookIntegrationProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')
  const [filterFormat, setFilterFormat] = useState('all')
  const [filterAccess, setFilterAccess] = useState('all')
  const [sortBy, setSortBy] = useState('title')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  // Mock data if none provided
  const mockEBooks: EBook[] = [
    {
      id: '1',
      title: 'Introduction to Machine Learning',
      author: 'Dr. Sarah Johnson',
      publisher: 'Tech Publications',
      isbn: '978-0123456789',
      category: 'Computer Science',
      language: 'English',
      format: 'pdf',
      fileSize: 15.2,
      pages: 450,
      rating: 4.5,
      downloads: 1250,
      views: 3400,
      description: 'Comprehensive guide to machine learning concepts and applications.',
      accessType: 'free',
      fileUrl: '/ebooks/ml-intro.pdf',
      addedDate: new Date('2024-01-15')
    },
    {
      id: '2',
      title: 'Advanced Database Systems',
      author: 'Prof. Michael Chen',
      publisher: 'Academic Press',
      isbn: '978-0987654321',
      category: 'Computer Science',
      language: 'English',
      format: 'epub',
      fileSize: 8.7,
      pages: 320,
      rating: 4.2,
      downloads: 890,
      views: 2100,
      description: 'Deep dive into modern database technologies and optimization.',
      accessType: 'premium',
      fileUrl: '/ebooks/advanced-db.epub',
      addedDate: new Date('2024-02-01')
    }
  ]

  const books = ebooks.length > 0 ? ebooks : mockEBooks

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === 'all' || book.category === filterCategory
    const matchesFormat = filterFormat === 'all' || book.format === filterFormat
    const matchesAccess = filterAccess === 'all' || book.accessType === filterAccess
    
    return matchesSearch && matchesCategory && matchesFormat && matchesAccess
  })

  const sortedBooks = [...filteredBooks].sort((a, b) => {
    switch (sortBy) {
      case 'title': return a.title.localeCompare(b.title)
      case 'author': return a.author.localeCompare(b.author)
      case 'rating': return b.rating - a.rating
      case 'downloads': return b.downloads - a.downloads
      case 'date': return b.addedDate.getTime() - a.addedDate.getTime()
      default: return 0
    }
  })

  const categories = [...new Set(books.map(book => book.category))]
  const totalSize = books.reduce((acc, book) => acc + book.fileSize, 0)
  const totalDownloads = books.reduce((acc, book) => acc + book.downloads, 0)

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'pdf': return '📄'
      case 'epub': return '📖'
      case 'mobi': return '📱'
      case 'audiobook': return '🎧'
      default: return '📄'
    }
  }

  const getAccessColor = (accessType: string) => {
    switch (accessType) {
      case 'free': return 'bg-green-100 text-green-800'
      case 'premium': return 'bg-blue-100 text-blue-800'
      case 'subscription': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ))
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">E-Book Library</h2>
          <p className="text-gray-600">Digital collection and online resources</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Globe className="h-4 w-4 mr-2" />
            Browse Online
          </Button>
          <Button>
            <BookOpen className="h-4 w-4 mr-2" />
            Upload E-Book
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Total E-Books</p>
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
                <p className="text-sm font-normal text-gray-600">Total Size</p>
                <p className="text-2xl font-medium">{totalSize.toFixed(1)} GB</p>
              </div>
              <Download className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Downloads</p>
                <p className="text-2xl font-medium">{totalDownloads.toLocaleString()}</p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Avg Rating</p>
                <p className="text-2xl font-medium">
                  {books.length > 0 ? (books.reduce((acc, book) => acc + book.rating, 0) / books.length).toFixed(1) : '0.0'}
                </p>
              </div>
              <Star className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search e-books..."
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
            <Select value={filterFormat} onValueChange={setFilterFormat}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Formats</SelectItem>
                <SelectItem value="pdf">PDF</SelectItem>
                <SelectItem value="epub">EPUB</SelectItem>
                <SelectItem value="mobi">MOBI</SelectItem>
                <SelectItem value="audiobook">Audiobook</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterAccess} onValueChange={setFilterAccess}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Access" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Access</SelectItem>
                <SelectItem value="free">Free</SelectItem>
                <SelectItem value="premium">Premium</SelectItem>
                <SelectItem value="subscription">Subscription</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="title">Title</SelectItem>
                <SelectItem value="author">Author</SelectItem>
                <SelectItem value="rating">Rating</SelectItem>
                <SelectItem value="downloads">Downloads</SelectItem>
                <SelectItem value="date">Date Added</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* E-Books Grid/List */}
      <Tabs value={viewMode} onValueChange={(value: any) => setViewMode(value)}>
        <div className="flex justify-between items-center">
          <TabsList>
            <TabsTrigger value="grid">Grid View</TabsTrigger>
            <TabsTrigger value="list">List View</TabsTrigger>
          </TabsList>
          <p className="text-sm text-gray-600">{sortedBooks.length} e-books found</p>
        </div>

        <TabsContent value="grid">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedBooks.map((book) => (
              <Card key={book.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {/* Book Cover Placeholder */}
                    <div className="aspect-[3/4] bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                      <div className="text-4xl">{getFormatIcon(book.format)}</div>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-sm line-clamp-2 mb-1">{book.title}</h3>
                      <p className="text-xs text-gray-600 mb-2">by {book.author}</p>
                      
                      <div className="flex items-center gap-1 mb-2">
                        {renderStars(book.rating)}
                        <span className="text-xs text-gray-600 ml-1">({book.rating})</span>
                      </div>
                      
                      <div className="flex items-center justify-between text-xs text-gray-600 mb-3">
                        <span>{book.pages} pages</span>
                        <span>{book.fileSize.toFixed(1)} MB</span>
                      </div>
                      
                      <div className="flex gap-1 mb-3">
                        <Badge variant="outline" className="text-xs">{book.format.toUpperCase()}</Badge>
                        <Badge className={`text-xs ${getAccessColor(book.accessType)}`}>
                          {book.accessType}
                        </Badge>
                      </div>
                      
                      <div className="flex gap-1">
                        <Button size="sm" className="flex-1" onClick={() => onView?.(book.id)}>
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => onDownload?.(book.id)}>
                          <Download className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="list">
          <div className="space-y-4">
            {sortedBooks.map((book) => (
              <Card key={book.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded flex items-center justify-center flex-shrink-0">
                      <div className="text-2xl">{getFormatIcon(book.format)}</div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold mb-1">{book.title}</h3>
                          <p className="text-sm text-gray-600 mb-2">by {book.author} • {book.publisher}</p>
                          
                          <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                            <div className="flex items-center gap-1">
                              {renderStars(book.rating)}
                              <span>({book.rating})</span>
                            </div>
                            <span>{book.downloads} downloads</span>
                            <span>{book.views} views</span>
                          </div>
                          
                          <p className="text-sm text-gray-600 line-clamp-2 mb-2">{book.description}</p>
                          
                          <div className="flex gap-2">
                            <Badge variant="outline">{book.format.toUpperCase()}</Badge>
                            <Badge className={getAccessColor(book.accessType)}>
                              {book.accessType}
                            </Badge>
                            <Badge variant="outline">{book.category}</Badge>
                          </div>
                        </div>
                        
                        <div className="flex gap-2 ml-4">
                          <Button size="sm" onClick={() => onView?.(book.id)}>
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => onDownload?.(book.id)}>
                            <Download className="h-4 w-4 mr-1" />
                            Download
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {sortedBooks.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-normal text-gray-900 mb-2">No e-books found</h3>
            <p className="text-gray-500">Try adjusting your search or filters.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
