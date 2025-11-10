'use client'

import { useState, useEffect } from 'react'
import { MessageCircle, Send, Phone, Video, Mail, Calendar, User, Search } from 'lucide-react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import Link from 'next/link'

export default function ParentCommunicationPage() {
  const [user, setUser] = useState<any>(null)
  const [selectedTab, setSelectedTab] = useState('messages')
  const [newMessage, setNewMessage] = useState('')

  useEffect(() => {
    const auth = localStorage.getItem('auth')
    if (auth) {
      const authData = JSON.parse(auth)
      if (authData.isAuthenticated && authData.user.portalType === 'parent') {
        setUser(authData.user)
      } else {
        window.location.href = '/parent-portal/auth/signin'
      }
    } else {
      window.location.href = '/parent-portal/auth/signin'
    }
  }, [])

  const messages = [
    {
      id: 1,
      from: 'Dr. Sharma (Class Teacher)',
      subject: 'Mid-term Performance Update',
      message: 'Rahul has shown excellent improvement in Mathematics and Science. His participation in class discussions has increased significantly.',
      timestamp: '2025-11-09 10:30 AM',
      type: 'received',
      read: false
    },
    {
      id: 2,
      from: 'Prof. Kumar (Computer Science)',
      subject: 'Project Submission Reminder',
      message: 'Please remind Rahul about the Machine Learning project submission due on November 20th. He can contact me during office hours for any clarifications.',
      timestamp: '2025-11-08 02:15 PM',
      type: 'received',
      read: true
    },
    {
      id: 3,
      from: 'You',
      subject: 'Regarding Attendance',
      message: 'Thank you for the update on Rahul\'s attendance. We will ensure he maintains regular attendance going forward.',
      timestamp: '2025-11-07 04:20 PM',
      type: 'sent',
      read: true
    },
    {
      id: 4,
      from: 'Administrative Office',
      subject: 'Fee Payment Reminder',
      message: 'This is a reminder that the semester fee payment of ₹15,000 is due on November 15th. Please make the payment to avoid late fees.',
      timestamp: '2025-11-06 09:00 AM',
      type: 'received',
      read: true
    }
  ]

  const faculty = [
    {
      name: 'Dr. Rajesh Sharma',
      designation: 'Class Teacher & Mathematics Professor',
      department: 'Mathematics',
      email: 'rajesh.sharma@college.edu',
      phone: '+91 98765 43210',
      officeHours: 'Mon-Fri, 2:00 PM - 4:00 PM',
      available: true
    },
    {
      name: 'Prof. Priya Kumar',
      designation: 'Computer Science Professor',
      department: 'Computer Science',
      email: 'priya.kumar@college.edu',
      phone: '+91 98765 43211',
      officeHours: 'Tue-Thu, 10:00 AM - 12:00 PM',
      available: false
    },
    {
      name: 'Dr. Amit Patel',
      designation: 'Physics Professor',
      department: 'Physics',
      email: 'amit.patel@college.edu',
      phone: '+91 98765 43212',
      officeHours: 'Mon-Wed-Fri, 11:00 AM - 1:00 PM',
      available: true
    }
  ]

  const announcements = [
    {
      title: 'Parent-Teacher Meeting Scheduled',
      content: 'The next parent-teacher meeting is scheduled for November 25th, 2025 from 10:00 AM to 4:00 PM.',
      date: '2025-11-09',
      priority: 'high'
    },
    {
      title: 'Winter Break Schedule',
      content: 'Winter break will commence from December 20th and classes will resume on January 8th, 2026.',
      date: '2025-11-08',
      priority: 'medium'
    },
    {
      title: 'Library Extended Hours',
      content: 'Library hours have been extended during exam period. Open from 7:00 AM to 11:00 PM.',
      date: '2025-11-07',
      priority: 'low'
    }
  ]

  const sendMessage = () => {
    if (newMessage.trim()) {
      // Send message logic here
      alert('Message sent successfully!')
      setNewMessage('')
    }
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
              <Link href="/parent-portal/dashboard" className="flex items-center">
                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center mr-3">
                  <MessageCircle className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-medium text-gray-900">Communication Center</h1>
                  <p className="text-sm text-gray-600">Connect with teachers and school</p>
                </div>
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Button size="sm">
                <Send className="h-4 w-4 mr-2" />
                New Message
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Communication Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Unread Messages</p>
                  <p className="text-2xl font-medium text-red-600">1</p>
                </div>
                <MessageCircle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Messages</p>
                  <p className="text-2xl font-medium text-blue-600">{messages.length}</p>
                </div>
                <Mail className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Available Faculty</p>
                  <p className="text-2xl font-medium text-green-600">{faculty.filter(f => f.available).length}</p>
                </div>
                <User className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Announcements</p>
                  <p className="text-2xl font-medium text-purple-600">{announcements.length}</p>
                </div>
                <Calendar className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tab Navigation */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setSelectedTab('messages')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  selectedTab === 'messages'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Messages
              </button>
              <button
                onClick={() => setSelectedTab('faculty')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  selectedTab === 'faculty'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Faculty Directory
              </button>
              <button
                onClick={() => setSelectedTab('announcements')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  selectedTab === 'announcements'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Announcements
              </button>
            </nav>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {selectedTab === 'messages' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Messages</span>
                    <div className="flex items-center space-x-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Search messages..."
                          className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-64 text-sm"
                        />
                      </div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div key={message.id} className={`border rounded-lg p-4 hover:shadow-sm transition-shadow ${
                        !message.read ? 'bg-blue-50 border-blue-200' : 'border-gray-200'
                      }`}>
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center">
                            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-3">
                              <User className="h-5 w-5 text-gray-600" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{message.from}</p>
                              <p className="text-sm text-gray-600">{message.subject}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-gray-500">{message.timestamp}</p>
                            {!message.read && (
                              <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mt-1"></span>
                            )}
                          </div>
                        </div>
                        <p className="text-gray-700 text-sm">{message.message}</p>
                        <div className="mt-3 flex space-x-2">
                          <Button size="sm" variant="outline">Reply</Button>
                          <Button size="sm" variant="ghost">Forward</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {selectedTab === 'faculty' && (
              <Card>
                <CardHeader>
                  <CardTitle>Faculty Directory</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {faculty.map((teacher, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                              <User className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                              <h4 className="font-medium text-gray-900">{teacher.name}</h4>
                              <p className="text-sm text-gray-600">{teacher.designation}</p>
                              <p className="text-sm text-gray-500">{teacher.department}</p>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              teacher.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                              {teacher.available ? 'Available' : 'Busy'}
                            </span>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <p className="text-xs text-gray-500">Email</p>
                            <p className="text-sm text-gray-700">{teacher.email}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Phone</p>
                            <p className="text-sm text-gray-700">{teacher.phone}</p>
                          </div>
                          <div className="md:col-span-2">
                            <p className="text-xs text-gray-500">Office Hours</p>
                            <p className="text-sm text-gray-700">{teacher.officeHours}</p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm">
                            <MessageCircle className="h-4 w-4 mr-1" />
                            Message
                          </Button>
                          <Button size="sm" variant="outline">
                            <Phone className="h-4 w-4 mr-1" />
                            Call
                          </Button>
                          <Button size="sm" variant="outline">
                            <Video className="h-4 w-4 mr-1" />
                            Video Call
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {selectedTab === 'announcements' && (
              <Card>
                <CardHeader>
                  <CardTitle>School Announcements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {announcements.map((announcement, index) => (
                      <div key={index} className={`border rounded-lg p-4 ${
                        announcement.priority === 'high' ? 'border-red-200 bg-red-50' :
                        announcement.priority === 'medium' ? 'border-yellow-200 bg-yellow-50' :
                        'border-gray-200'
                      }`}>
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium text-gray-900">{announcement.title}</h4>
                          <div className="flex items-center space-x-2">
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              announcement.priority === 'high' ? 'bg-red-100 text-red-800' :
                              announcement.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {announcement.priority.toUpperCase()}
                            </span>
                            <span className="text-xs text-gray-500">{announcement.date}</span>
                          </div>
                        </div>
                        <p className="text-gray-700 text-sm">{announcement.content}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Compose Message */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Message</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm">
                    <option>Select Recipient</option>
                    <option>Dr. Rajesh Sharma (Class Teacher)</option>
                    <option>Prof. Priya Kumar (Computer Science)</option>
                    <option>Dr. Amit Patel (Physics)</option>
                    <option>Administrative Office</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Subject"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  />
                  <textarea
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    rows={4}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  />
                  <Button onClick={sendMessage} className="w-full">
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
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
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Meeting
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Phone className="h-4 w-4 mr-2" />
                    Request Callback
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Mail className="h-4 w-4 mr-2" />
                    Email Principal
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle>Emergency Contacts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="font-medium text-gray-900">Principal's Office</p>
                    <p className="text-gray-600">+91 11 2345 6789</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Administrative Office</p>
                    <p className="text-gray-600">+91 11 2345 6790</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Medical Room</p>
                    <p className="text-gray-600">+91 11 2345 6791</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Transport Office</p>
                    <p className="text-gray-600">+91 11 2345 6792</p>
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
