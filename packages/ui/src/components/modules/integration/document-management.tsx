'use client'

import { useState } from 'react'
import { 
  FileText, 
  Upload, 
  Download, 
  Eye, 
  Edit, 
  Trash2, 
  Share, 
  Lock,
  Unlock,
  Search,
  Filter,
  FolderOpen,
  File,
  Image,
  FileVideo,
  FileAudio,
  Archive,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Settings,
  Cloud,
  HardDrive,
  Scan
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../ui/card'
import { Button } from '../../ui/button'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Badge } from '../../ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../ui/table'
import { Progress } from '../../ui/progress'

interface Document {
  id: string
  name: string
  type: string
  size: number
  category: string
  uploadedBy: string
  uploadDate: string
  lastModified: string
  status: 'processing' | 'completed' | 'failed' | 'archived'
  permissions: 'public' | 'private' | 'restricted'
  downloadCount: number
  tags: string[]
  version: string
  checksum: string
}

interface DocumentCategory {
  id: string
  name: string
  description: string
  fileCount: number
  totalSize: number
  allowedTypes: string[]
  maxFileSize: number
  retentionPeriod: number
}

interface UploadTask {
  id: string
  fileName: string
  fileSize: number
  progress: number
  status: 'uploading' | 'processing' | 'completed' | 'failed'
  uploadedBy: string
  startTime: string
  category: string
}

export function DocumentManagement() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')

  const documents: Document[] = [
    {
      id: '1',
      name: 'Student_Handbook_2024.pdf',
      type: 'pdf',
      size: 2048576,
      category: 'Academic',
      uploadedBy: 'Admin',
      uploadDate: '2024-01-15T10:30:00Z',
      lastModified: '2024-01-15T10:30:00Z',
      status: 'completed',
      permissions: 'public',
      downloadCount: 245,
      tags: ['handbook', 'student', 'academic'],
      version: '1.0',
      checksum: 'sha256:abc123...'
    },
    {
      id: '2',
      name: 'Admission_Form_Template.docx',
      type: 'docx',
      size: 512000,
      category: 'Admission',
      uploadedBy: 'Admission Officer',
      uploadDate: '2024-01-18T14:20:00Z',
      lastModified: '2024-01-19T09:15:00Z',
      status: 'completed',
      permissions: 'restricted',
      downloadCount: 89,
      tags: ['admission', 'form', 'template'],
      version: '2.1',
      checksum: 'sha256:def456...'
    },
    {
      id: '3',
      name: 'Faculty_Meeting_Recording.mp4',
      type: 'mp4',
      size: 104857600,
      category: 'Administrative',
      uploadedBy: 'HR Manager',
      uploadDate: '2024-01-20T11:00:00Z',
      lastModified: '2024-01-20T11:00:00Z',
      status: 'processing',
      permissions: 'private',
      downloadCount: 12,
      tags: ['meeting', 'faculty', 'recording'],
      version: '1.0',
      checksum: 'sha256:ghi789...'
    }
  ]

  const categories: DocumentCategory[] = [
    {
      id: '1',
      name: 'Academic',
      description: 'Academic documents, syllabi, and course materials',
      fileCount: 156,
      totalSize: 524288000,
      allowedTypes: ['pdf', 'docx', 'pptx', 'xlsx'],
      maxFileSize: 50000000,
      retentionPeriod: 7
    },
    {
      id: '2',
      name: 'Admission',
      description: 'Admission forms, applications, and related documents',
      fileCount: 89,
      totalSize: 125829120,
      allowedTypes: ['pdf', 'docx', 'jpg', 'png'],
      maxFileSize: 10000000,
      retentionPeriod: 5
    },
    {
      id: '3',
      name: 'Administrative',
      description: 'Administrative documents and records',
      fileCount: 234,
      totalSize: 1073741824,
      allowedTypes: ['pdf', 'docx', 'xlsx', 'mp4', 'mp3'],
      maxFileSize: 100000000,
      retentionPeriod: 10
    }
  ]

  const uploadTasks: UploadTask[] = [
    {
      id: '1',
      fileName: 'Exam_Schedule_Spring2024.pdf',
      fileSize: 1048576,
      progress: 85,
      status: 'uploading',
      uploadedBy: 'Academic Officer',
      startTime: '2024-01-20T12:30:00Z',
      category: 'Academic'
    },
    {
      id: '2',
      fileName: 'Student_Photos_Batch2024.zip',
      fileSize: 52428800,
      progress: 100,
      status: 'processing',
      uploadedBy: 'Admin',
      startTime: '2024-01-20T11:45:00Z',
      category: 'Administrative'
    }
  ]

  const getFileIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'pdf': return FileText
      case 'docx': case 'doc': return FileText
      case 'xlsx': case 'xls': return FileText
      case 'pptx': case 'ppt': return FileText
      case 'jpg': case 'jpeg': case 'png': case 'gif': return Image
      case 'mp4': case 'avi': case 'mov': return FileVideo
      case 'mp3': case 'wav': return FileAudio
      case 'zip': case 'rar': return Archive
      default: return File
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800'
      case 'processing': case 'uploading': return 'bg-blue-100 text-blue-800'
      case 'failed': return 'bg-red-100 text-red-800'
      case 'archived': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPermissionIcon = (permission: string) => {
    switch (permission) {
      case 'public': return Unlock
      case 'private': return Lock
      case 'restricted': return AlertTriangle
      default: return Lock
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = filterCategory === 'all' || doc.category === filterCategory
    const matchesStatus = filterStatus === 'all' || doc.status === filterStatus
    return matchesSearch && matchesCategory && matchesStatus
  })

  const totalFiles = documents.length
  const totalSize = documents.reduce((sum, doc) => sum + doc.size, 0)
  const processingFiles = documents.filter(doc => doc.status === 'processing').length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-medium tracking-tight">Document Management</h2>
          <p className="text-muted-foreground">
            File upload, processing, and document management system
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Button>
          <Button>
            <Upload className="mr-2 h-4 w-4" />
            Upload Files
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Total Files</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">{totalFiles.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Across all categories
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Storage Used</CardTitle>
            <HardDrive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">{formatFileSize(totalSize)}</div>
            <p className="text-xs text-muted-foreground">
              Of 10 GB allocated
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Processing</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">{processingFiles}</div>
            <p className="text-xs text-muted-foreground">
              Files being processed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Categories</CardTitle>
            <FolderOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">{categories.length}</div>
            <p className="text-xs text-muted-foreground">
              Document categories
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="documents" className="space-y-4">
        <TabsList>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="uploads">Upload Queue</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="documents" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle>Filter Documents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    placeholder="Search documents..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={filterCategory} onValueChange={setFilterCategory}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.name}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Documents Table */}
          <Card>
            <CardHeader>
              <CardTitle>Documents ({filteredDocuments.length} files)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>File</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Size</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Permissions</TableHead>
                      <TableHead>Downloads</TableHead>
                      <TableHead>Modified</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredDocuments.map((document) => {
                      const FileIcon = getFileIcon(document.type)
                      const PermissionIcon = getPermissionIcon(document.permissions)
                      return (
                        <TableRow key={document.id}>
                          <TableCell>
                            <div className="flex items-center space-x-3">
                              <FileIcon className="h-5 w-5 text-muted-foreground" />
                              <div>
                                <div className="font-normal">{document.name}</div>
                                <div className="text-sm text-muted-foreground">
                                  v{document.version} • {document.uploadedBy}
                                </div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{document.category}</Badge>
                          </TableCell>
                          <TableCell className="text-sm">
                            {formatFileSize(document.size)}
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(document.status)}>
                              {document.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center">
                              <PermissionIcon className="mr-1 h-4 w-4" />
                              {document.permissions}
                            </div>
                          </TableCell>
                          <TableCell>{document.downloadCount}</TableCell>
                          <TableCell className="text-sm">
                            {new Date(document.lastModified).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button size="sm" variant="ghost">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="ghost">
                                <Download className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="ghost">
                                <Share className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="ghost">
                                <Edit className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="uploads" className="space-y-4">
          {/* Upload Queue */}
          <Card>
            <CardHeader>
              <CardTitle>Upload Queue</CardTitle>
              <CardDescription>
                Monitor file upload progress and processing status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {uploadTasks.map((task) => (
                  <div key={task.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <Upload className="h-5 w-5 text-blue-600" />
                        <div>
                          <div className="font-normal">{task.fileName}</div>
                          <div className="text-sm text-muted-foreground">
                            {formatFileSize(task.fileSize)} • {task.uploadedBy} • {task.category}
                          </div>
                        </div>
                      </div>
                      <Badge className={getStatusColor(task.status)}>
                        {task.status}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{task.progress}%</span>
                      </div>
                      <Progress value={task.progress} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories" className="space-y-4">
          {/* Document Categories */}
          <div className="grid gap-4">
            {categories.map((category) => (
              <Card key={category.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>{category.name}</CardTitle>
                      <CardDescription>{category.description}</CardDescription>
                    </div>
                    <Button size="sm" variant="outline">
                      <Settings className="mr-1 h-4 w-4" />
                      Configure
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <span className="text-sm font-normal">Files:</span>
                      <p className="text-lg font-medium">{category.fileCount}</p>
                    </div>
                    <div>
                      <span className="text-sm font-normal">Total Size:</span>
                      <p className="text-lg font-medium">{formatFileSize(category.totalSize)}</p>
                    </div>
                    <div>
                      <span className="text-sm font-normal">Max File Size:</span>
                      <p className="text-sm">{formatFileSize(category.maxFileSize)}</p>
                    </div>
                    <div>
                      <span className="text-sm font-normal">Retention:</span>
                      <p className="text-sm">{category.retentionPeriod} years</p>
                    </div>
                  </div>
                  <div>
                    <span className="text-sm font-normal">Allowed Types:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {category.allowedTypes.map((type) => (
                        <Badge key={type} variant="outline" className="text-xs">
                          {type.toUpperCase()}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          {/* Analytics Dashboard */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Storage Usage by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categories.map((category) => {
                    const percentage = (category.totalSize / totalSize) * 100
                    return (
                      <div key={category.id} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>{category.name}</span>
                          <span>{formatFileSize(category.totalSize)}</span>
                        </div>
                        <Progress value={percentage} className="h-2" />
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>File Type Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm">PDF Documents</span>
                    <span className="font-normal">45%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Word Documents</span>
                    <span className="font-normal">25%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Images</span>
                    <span className="font-normal">20%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Videos</span>
                    <span className="font-normal">8%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Others</span>
                    <span className="font-normal">2%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
