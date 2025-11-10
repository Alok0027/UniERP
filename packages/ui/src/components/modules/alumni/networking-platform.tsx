'use client'

import React, { useState } from 'react'
import { Users, MessageCircle, Briefcase, MapPin, Search, Filter, Plus, Heart, Share2, BookOpen } from 'lucide-react'
import { Button } from '../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../ui/dialog'
import { Textarea } from '../../ui/textarea'
import { cn } from '../../../lib/utils'

interface NetworkingPost {
  id: string
  authorId: string
  authorName: string
  authorTitle: string
  authorCompany: string
  authorGraduationYear: number
  content: string
  type: 'job_posting' | 'opportunity' | 'achievement' | 'question' | 'event' | 'general'
  tags: string[]
  likes: number
  comments: number
  shares: number
  createdDate: Date
  isLiked: boolean
  attachments?: string[]
}

interface NetworkingConnection {
  id: string
  fromAlumniId: string
  toAlumniId: string
  toAlumniName: string
  toAlumniTitle: string
  toAlumniCompany: string
  toAlumniGraduationYear: number
  status: 'pending' | 'accepted' | 'declined'
  connectionDate: Date
  mutualConnections: number
}

interface JobPosting {
  id: string
  posterId: string
  posterName: string
  company: string
  position: string
  location: string
  type: 'full_time' | 'part_time' | 'contract' | 'internship'
  experience: string
  skills: string[]
  description: string
  applicationDeadline: Date
  postedDate: Date
  applicationsCount: number
}

interface NetworkingPlatformProps {
  posts?: NetworkingPost[]
  connections?: NetworkingConnection[]
  jobPostings?: JobPosting[]
  currentAlumniId?: string
  onCreatePost?: (post: Omit<NetworkingPost, 'id' | 'createdDate' | 'likes' | 'comments' | 'shares' | 'isLiked'>) => void
  onLikePost?: (postId: string) => void
  onConnectAlumni?: (alumniId: string) => void
  className?: string
}

export function NetworkingPlatform({ 
  posts = [],
  connections = [],
  jobPostings = [],
  currentAlumniId = 'ALU001',
  onCreatePost,
  onLikePost,
  onConnectAlumni,
  className 
}: NetworkingPlatformProps) {
  const [activeTab, setActiveTab] = useState<'feed' | 'connections' | 'jobs' | 'directory'>('feed')
  const [filterType, setFilterType] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false)
  const [newPost, setNewPost] = useState({
    content: '',
    type: 'general' as const,
    tags: [] as string[]
  })

  // Mock data if none provided
  const mockPosts: NetworkingPost[] = [
    {
      id: '1',
      authorId: 'ALU002',
      authorName: 'Priya Sharma',
      authorTitle: 'Senior Software Engineer',
      authorCompany: 'Google',
      authorGraduationYear: 2020,
      content: 'Excited to share that our team at Google is hiring for multiple positions! Looking for talented engineers with experience in React, Node.js, and cloud technologies. Feel free to reach out if interested! #hiring #tech #opportunities',
      type: 'job_posting',
      tags: ['hiring', 'tech', 'google', 'software'],
      likes: 24,
      comments: 8,
      shares: 12,
      createdDate: new Date(Date.now() - 2 * 60 * 60 * 1000),
      isLiked: false
    },
    {
      id: '2',
      authorId: 'ALU003',
      authorName: 'Rahul Kumar',
      authorTitle: 'Product Manager',
      authorCompany: 'Microsoft',
      authorGraduationYear: 2019,
      content: 'Just completed my MBA from IIM Bangalore! Grateful for the journey and excited for new opportunities in product management. Special thanks to our college for the strong foundation. #achievement #mba #productmanagement',
      type: 'achievement',
      tags: ['achievement', 'mba', 'education'],
      likes: 45,
      comments: 15,
      shares: 8,
      createdDate: new Date(Date.now() - 6 * 60 * 60 * 1000),
      isLiked: true
    },
    {
      id: '3',
      authorId: 'ALU004',
      authorName: 'Sneha Patel',
      authorTitle: 'Data Scientist',
      authorCompany: 'Amazon',
      authorGraduationYear: 2021,
      content: 'Looking for advice on transitioning from data science to machine learning engineering. Any alumni working in ML who could share their experience? Would love to connect! #advice #machinelearning #career',
      type: 'question',
      tags: ['advice', 'ml', 'career'],
      likes: 12,
      comments: 18,
      shares: 3,
      createdDate: new Date(Date.now() - 12 * 60 * 60 * 1000),
      isLiked: false
    }
  ]

  const mockConnections: NetworkingConnection[] = [
    {
      id: '1',
      fromAlumniId: currentAlumniId,
      toAlumniId: 'ALU002',
      toAlumniName: 'Priya Sharma',
      toAlumniTitle: 'Senior Software Engineer',
      toAlumniCompany: 'Google',
      toAlumniGraduationYear: 2020,
      status: 'accepted',
      connectionDate: new Date('2024-09-15'),
      mutualConnections: 5
    },
    {
      id: '2',
      fromAlumniId: currentAlumniId,
      toAlumniId: 'ALU005',
      toAlumniName: 'Amit Singh',
      toAlumniTitle: 'Startup Founder',
      toAlumniCompany: 'TechStart Inc',
      toAlumniGraduationYear: 2018,
      status: 'pending',
      connectionDate: new Date('2024-10-20'),
      mutualConnections: 3
    }
  ]

  const mockJobPostings: JobPosting[] = [
    {
      id: '1',
      posterId: 'ALU002',
      posterName: 'Priya Sharma',
      company: 'Google',
      position: 'Senior Frontend Developer',
      location: 'Bangalore, India',
      type: 'full_time',
      experience: '3-5 years',
      skills: ['React', 'TypeScript', 'Node.js', 'GraphQL'],
      description: 'We are looking for a passionate frontend developer to join our team and work on cutting-edge web applications.',
      applicationDeadline: new Date('2024-11-30'),
      postedDate: new Date('2024-10-15'),
      applicationsCount: 12
    },
    {
      id: '2',
      posterId: 'ALU006',
      posterName: 'Rajesh Gupta',
      company: 'Startup Hub',
      position: 'Product Manager Intern',
      location: 'Remote',
      type: 'internship',
      experience: '0-1 years',
      skills: ['Product Management', 'Analytics', 'User Research'],
      description: 'Great opportunity for recent graduates to learn product management in a fast-paced startup environment.',
      applicationDeadline: new Date('2024-11-15'),
      postedDate: new Date('2024-10-10'),
      applicationsCount: 8
    }
  ]

  const postData = posts.length > 0 ? posts : mockPosts
  const connectionData = connections.length > 0 ? connections : mockConnections
  const jobData = jobPostings.length > 0 ? jobPostings : mockJobPostings

  const filteredPosts = postData.filter(post => {
    const matchesType = filterType === 'all' || post.type === filterType
    const matchesSearch = post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.authorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesType && matchesSearch
  })

  const getPostTypeColor = (type: string) => {
    switch (type) {
      case 'job_posting': return 'bg-blue-100 text-blue-800'
      case 'opportunity': return 'bg-green-100 text-green-800'
      case 'achievement': return 'bg-purple-100 text-purple-800'
      case 'question': return 'bg-yellow-100 text-yellow-800'
      case 'event': return 'bg-pink-100 text-pink-800'
      case 'general': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getJobTypeColor = (type: string) => {
    switch (type) {
      case 'full_time': return 'bg-green-100 text-green-800'
      case 'part_time': return 'bg-blue-100 text-blue-800'
      case 'contract': return 'bg-yellow-100 text-yellow-800'
      case 'internship': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const handleCreatePost = () => {
    if (newPost.content.trim()) {
      onCreatePost?.({
        authorId: currentAlumniId,
        authorName: 'Current User',
        authorTitle: 'Alumni',
        authorCompany: 'Company',
        authorGraduationYear: 2020,
        content: newPost.content,
        type: newPost.type,
        tags: newPost.tags
      })
      setNewPost({ content: '', type: 'general', tags: [] })
      setIsCreatePostOpen(false)
    }
  }

  const statistics = {
    totalPosts: postData.length,
    myConnections: connectionData.filter(c => c.status === 'accepted').length,
    pendingRequests: connectionData.filter(c => c.status === 'pending').length,
    activeJobs: jobData.length
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">Alumni Networking</h2>
          <p className="text-gray-600">Connect, share, and grow with fellow alumni</p>
        </div>
        <Dialog open={isCreatePostOpen} onOpenChange={setIsCreatePostOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Post
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Post</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-normal">Post Type</label>
                <Select value={newPost.type} onValueChange={(value: any) => setNewPost(prev => ({ ...prev, type: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General</SelectItem>
                    <SelectItem value="job_posting">Job Posting</SelectItem>
                    <SelectItem value="opportunity">Opportunity</SelectItem>
                    <SelectItem value="achievement">Achievement</SelectItem>
                    <SelectItem value="question">Question</SelectItem>
                    <SelectItem value="event">Event</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-normal">Content</label>
                <Textarea
                  value={newPost.content}
                  onChange={(e) => setNewPost(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="Share something with the alumni community..."
                  rows={4}
                />
              </div>
              <div>
                <label className="text-sm font-normal">Tags (comma separated)</label>
                <Input
                  placeholder="e.g., hiring, tech, advice"
                  onChange={(e) => setNewPost(prev => ({ 
                    ...prev, 
                    tags: e.target.value.split(',').map(tag => tag.trim()).filter(Boolean)
                  }))}
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleCreatePost}>
                  Post
                </Button>
                <Button variant="outline" onClick={() => setIsCreatePostOpen(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Total Posts</p>
                <p className="text-2xl font-medium">{statistics.totalPosts}</p>
              </div>
              <MessageCircle className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">My Connections</p>
                <p className="text-2xl font-medium text-green-600">{statistics.myConnections}</p>
              </div>
              <Users className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Pending Requests</p>
                <p className="text-2xl font-medium text-yellow-600">{statistics.pendingRequests}</p>
              </div>
              <Users className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Active Jobs</p>
                <p className="text-2xl font-medium text-purple-600">{statistics.activeJobs}</p>
              </div>
              <Briefcase className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-2">
            <Button 
              variant={activeTab === 'feed' ? 'default' : 'outline'}
              onClick={() => setActiveTab('feed')}
            >
              Feed
            </Button>
            <Button 
              variant={activeTab === 'connections' ? 'default' : 'outline'}
              onClick={() => setActiveTab('connections')}
            >
              My Network
            </Button>
            <Button 
              variant={activeTab === 'jobs' ? 'default' : 'outline'}
              onClick={() => setActiveTab('jobs')}
            >
              Job Board
            </Button>
            <Button 
              variant={activeTab === 'directory' ? 'default' : 'outline'}
              onClick={() => setActiveTab('directory')}
            >
              Alumni Directory
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Feed Tab */}
      {activeTab === 'feed' && (
        <>
          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search posts..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Posts</SelectItem>
                    <SelectItem value="job_posting">Job Postings</SelectItem>
                    <SelectItem value="opportunity">Opportunities</SelectItem>
                    <SelectItem value="achievement">Achievements</SelectItem>
                    <SelectItem value="question">Questions</SelectItem>
                    <SelectItem value="event">Events</SelectItem>
                    <SelectItem value="general">General</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Posts Feed */}
          <div className="space-y-4">
            {filteredPosts.map((post) => (
              <Card key={post.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                          {post.authorName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <h4 className="font-semibold">{post.authorName}</h4>
                          <p className="text-sm text-gray-600">{post.authorTitle} at {post.authorCompany}</p>
                          <p className="text-xs text-gray-500">Class of {post.authorGraduationYear} • {post.createdDate.toLocaleDateString()}</p>
                        </div>
                      </div>
                      <Badge className={getPostTypeColor(post.type)}>
                        {post.type.replace('_', ' ')}
                      </Badge>
                    </div>

                    <div className="space-y-3">
                      <p className="text-gray-800 leading-relaxed">{post.content}</p>
                      
                      {post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {post.tags.map((tag, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              #{tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t">
                      <div className="flex items-center gap-4">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => onLikePost?.(post.id)}
                          className={post.isLiked ? 'text-red-600' : ''}
                        >
                          <Heart className={`h-4 w-4 mr-1 ${post.isLiked ? 'fill-current' : ''}`} />
                          {post.likes}
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MessageCircle className="h-4 w-4 mr-1" />
                          {post.comments}
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Share2 className="h-4 w-4 mr-1" />
                          {post.shares}
                        </Button>
                      </div>
                      <Button variant="outline" size="sm">
                        Connect
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}

      {/* Connections Tab */}
      {activeTab === 'connections' && (
        <div className="space-y-4">
          {connectionData.map((connection) => (
            <Card key={connection.id}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {connection.toAlumniName.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h4 className="font-semibold">{connection.toAlumniName}</h4>
                      <p className="text-sm text-gray-600">{connection.toAlumniTitle} at {connection.toAlumniCompany}</p>
                      <p className="text-xs text-gray-500">
                        Class of {connection.toAlumniGraduationYear} • {connection.mutualConnections} mutual connections
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={connection.status === 'accepted' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                      {connection.status}
                    </Badge>
                    <Button variant="outline" size="sm">
                      <MessageCircle className="h-3 w-3 mr-1" />
                      Message
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Jobs Tab */}
      {activeTab === 'jobs' && (
        <div className="space-y-4">
          {jobData.map((job) => (
            <Card key={job.id}>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-lg">{job.position}</h3>
                      <p className="text-gray-600">{job.company}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Briefcase className="h-3 w-3" />
                          {job.experience}
                        </div>
                        <span>Posted by {job.posterName}</span>
                      </div>
                    </div>
                    <Badge className={getJobTypeColor(job.type)}>
                      {job.type.replace('_', ' ')}
                    </Badge>
                  </div>

                  <p className="text-gray-700">{job.description}</p>

                  <div>
                    <p className="font-normal text-sm mb-2">Required Skills:</p>
                    <div className="flex flex-wrap gap-1">
                      {job.skills.map((skill, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t">
                    <div className="text-sm text-gray-600">
                      <p>Deadline: {job.applicationDeadline.toLocaleDateString()}</p>
                      <p>{job.applicationsCount} applications</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        Learn More
                      </Button>
                      <Button size="sm">
                        Apply Now
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Directory Tab */}
      {activeTab === 'directory' && (
        <Card>
          <CardContent className="text-center py-12">
            <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-normal text-gray-900 mb-2">Alumni Directory</h3>
            <p className="text-gray-500">Browse and search through our comprehensive alumni database.</p>
            <Button className="mt-4">
              Browse Directory
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
