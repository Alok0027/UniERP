'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import { Puzzle, Plus, Code, Eye, Settings, Save, Play, Download, Upload, Layers } from 'lucide-react'

interface CustomModule {
  id: string
  name: string
  description: string
  category: string
  status: 'draft' | 'published' | 'archived'
  version: string
  createdBy: string
  createdDate: string
  lastModified: string
  fields: ModuleField[]
  permissions: string[]
  workflows: Workflow[]
}

interface ModuleField {
  id: string
  name: string
  type: 'text' | 'number' | 'date' | 'select' | 'checkbox' | 'file'
  required: boolean
  options?: string[]
  validation?: string
}

interface Workflow {
  id: string
  name: string
  trigger: string
  actions: WorkflowAction[]
}

interface WorkflowAction {
  id: string
  type: 'email' | 'notification' | 'update_field' | 'create_record'
  config: any
}

export default function ModuleBuilderPage() {
  const [modules, setModules] = useState<CustomModule[]>([])
  const [activeTab, setActiveTab] = useState<'overview' | 'builder' | 'templates' | 'marketplace'>('overview')
  const [selectedModule, setSelectedModule] = useState<CustomModule | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const mockModules: CustomModule[] = [
      {
        id: '1',
        name: 'Event Management',
        description: 'Manage college events, registrations, and attendance',
        category: 'Administrative',
        status: 'published',
        version: '1.2.0',
        createdBy: 'Admin User',
        createdDate: '2024-01-15',
        lastModified: '2024-03-01',
        fields: [
          { id: '1', name: 'Event Name', type: 'text', required: true },
          { id: '2', name: 'Event Date', type: 'date', required: true },
          { id: '3', name: 'Capacity', type: 'number', required: true },
          { id: '4', name: 'Category', type: 'select', required: true, options: ['Academic', 'Cultural', 'Sports'] }
        ],
        permissions: ['view_events', 'create_events', 'manage_events'],
        workflows: [
          {
            id: '1',
            name: 'Event Registration',
            trigger: 'on_registration',
            actions: [
              { id: '1', type: 'email', config: { template: 'registration_confirmation' } },
              { id: '2', type: 'notification', config: { message: 'New event registration' } }
            ]
          }
        ]
      },
      {
        id: '2',
        name: 'Hostel Management',
        description: 'Room allocation, maintenance requests, and hostel administration',
        category: 'Residential',
        status: 'draft',
        version: '0.8.0',
        createdBy: 'Hostel Warden',
        createdDate: '2024-02-20',
        lastModified: '2024-03-05',
        fields: [
          { id: '1', name: 'Room Number', type: 'text', required: true },
          { id: '2', name: 'Occupancy', type: 'number', required: true },
          { id: '3', name: 'Rent Amount', type: 'number', required: true },
          { id: '4', name: 'Facilities', type: 'checkbox', required: false }
        ],
        permissions: ['view_rooms', 'allocate_rooms', 'manage_hostel'],
        workflows: []
      },
      {
        id: '3',
        name: 'Placement Tracker',
        description: 'Track student placements, company visits, and job statistics',
        category: 'Career Services',
        status: 'published',
        version: '2.1.0',
        createdBy: 'Placement Officer',
        createdDate: '2023-12-10',
        lastModified: '2024-02-28',
        fields: [
          { id: '1', name: 'Company Name', type: 'text', required: true },
          { id: '2', name: 'Package Offered', type: 'number', required: true },
          { id: '3', name: 'Job Role', type: 'text', required: true },
          { id: '4', name: 'Selection Status', type: 'select', required: true, options: ['Selected', 'Rejected', 'Pending'] }
        ],
        permissions: ['view_placements', 'update_placements', 'generate_reports'],
        workflows: []
      }
    ]

    setTimeout(() => {
      setModules(mockModules)
      setLoading(false)
    }, 1000)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'text-green-600 bg-green-100'
      case 'draft': return 'text-yellow-600 bg-yellow-100'
      case 'archived': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getFieldTypeIcon = (type: string) => {
    switch (type) {
      case 'text': return '📝'
      case 'number': return '🔢'
      case 'date': return '📅'
      case 'select': return '📋'
      case 'checkbox': return '☑️'
      case 'file': return '📎'
      default: return '📝'
    }
  }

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
              <Puzzle className="h-6 w-6 mr-2 text-blue-600" />
              Custom Module Builder
            </h1>
            <p className="text-gray-600 mt-1">Create and customize modules with low-code tools</p>
          </div>
          <div className="flex space-x-2">
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              <Upload className="h-4 w-4 mr-2" />
              Import Module
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="h-4 w-4 mr-2" />
              New Module
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <div className="flex space-x-4">
          {[
            { id: 'overview', label: 'Module Overview' },
            { id: 'builder', label: 'Visual Builder' },
            { id: 'templates', label: 'Templates' },
            { id: 'marketplace', label: 'Module Marketplace' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-lg font-normal transition-colors ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 py-6">
        {activeTab === 'overview' && (
          <>
            {/* Module Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Modules</p>
                      <p className="text-2xl font-medium text-blue-600">{modules.length}</p>
                    </div>
                    <Puzzle className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Published</p>
                      <p className="text-2xl font-medium text-green-600">{modules.filter(m => m.status === 'published').length}</p>
                    </div>
                    <Play className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">In Development</p>
                      <p className="text-2xl font-medium text-yellow-600">{modules.filter(m => m.status === 'draft').length}</p>
                    </div>
                    <Code className="h-8 w-8 text-yellow-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Categories</p>
                      <p className="text-2xl font-medium text-purple-600">5</p>
                    </div>
                    <Layers className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Custom Modules List */}
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900">Custom Modules</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {modules.map((module) => (
                    <Card key={module.id} className="border-gray-200 hover:shadow-md transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg text-gray-900 mb-1">{module.name}</CardTitle>
                            <p className="text-sm text-gray-600">{module.description}</p>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-normal ${getStatusColor(module.status)}`}>
                            {module.status.toUpperCase()}
                          </span>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3 mb-4">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Category:</span>
                            <span className="font-normal text-gray-900">{module.category}</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Version:</span>
                            <span className="font-normal text-gray-900">{module.version}</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Fields:</span>
                            <span className="font-normal text-gray-900">{module.fields.length}</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Created By:</span>
                            <span className="font-normal text-gray-900">{module.createdBy}</span>
                          </div>
                        </div>

                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setSelectedModule(module)}
                            className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50"
                          >
                            <Eye className="h-3 w-3 mr-1" />
                            View
                          </Button>
                          <Button
                            size="sm"
                            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                          >
                            <Settings className="h-3 w-3 mr-1" />
                            Edit
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {activeTab === 'builder' && (
          <div className="space-y-6">
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900">Visual Module Builder</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Field Components */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Field Components</h3>
                    <div className="space-y-2">
                      {[
                        { type: 'text', label: 'Text Input' },
                        { type: 'number', label: 'Number Input' },
                        { type: 'date', label: 'Date Picker' },
                        { type: 'select', label: 'Dropdown' },
                        { type: 'checkbox', label: 'Checkbox' },
                        { type: 'file', label: 'File Upload' }
                      ].map((field) => (
                        <div
                          key={field.type}
                          className="p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                          draggable
                        >
                          <div className="flex items-center space-x-2">
                            <span className="text-lg">{getFieldTypeIcon(field.type)}</span>
                            <span className="font-normal text-gray-900">{field.label}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Builder Canvas */}
                  <div className="lg:col-span-2">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 min-h-96 bg-gray-50">
                      <div className="text-center text-gray-500">
                        <Puzzle className="h-12 w-12 mx-auto mb-4" />
                        <h3 className="text-lg font-normal mb-2">Drag & Drop Module Builder</h3>
                        <p>Drag field components here to build your custom module</p>
                      </div>
                    </div>
                    
                    <div className="flex space-x-3 mt-4">
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                        <Save className="h-4 w-4 mr-2" />
                        Save Module
                      </Button>
                      <Button variant="outline">
                        <Eye className="h-4 w-4 mr-2" />
                        Preview
                      </Button>
                      <Button variant="outline">
                        <Code className="h-4 w-4 mr-2" />
                        View Code
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'templates' && (
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-gray-900">Module Templates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    name: 'Event Management',
                    description: 'Manage events, registrations, and attendance',
                    category: 'Administrative',
                    fields: 8,
                    workflows: 3
                  },
                  {
                    name: 'Asset Tracking',
                    description: 'Track institutional assets and equipment',
                    category: 'Operations',
                    fields: 12,
                    workflows: 2
                  },
                  {
                    name: 'Visitor Management',
                    description: 'Register and track campus visitors',
                    category: 'Security',
                    fields: 6,
                    workflows: 4
                  },
                  {
                    name: 'Research Projects',
                    description: 'Manage research projects and publications',
                    category: 'Academic',
                    fields: 15,
                    workflows: 5
                  },
                  {
                    name: 'Transport Management',
                    description: 'Manage college buses and routes',
                    category: 'Operations',
                    fields: 10,
                    workflows: 3
                  },
                  {
                    name: 'Health Records',
                    description: 'Student health and medical records',
                    category: 'Healthcare',
                    fields: 18,
                    workflows: 6
                  }
                ].map((template, index) => (
                  <Card key={index} className="border-gray-200 hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{template.name}</h3>
                      <p className="text-gray-600 mb-4">{template.description}</p>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Category:</span>
                          <span className="font-normal text-gray-900">{template.category}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Fields:</span>
                          <span className="font-normal text-gray-900">{template.fields}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Workflows:</span>
                          <span className="font-normal text-gray-900">{template.workflows}</span>
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          <Eye className="h-3 w-3 mr-1" />
                          Preview
                        </Button>
                        <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
                          Use Template
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'marketplace' && (
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-gray-900">Module Marketplace</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Puzzle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Module Marketplace</h3>
                <p className="text-gray-600 mb-6">
                  Discover and install modules created by the community
                </p>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Download className="h-4 w-4 mr-2" />
                  Browse Marketplace
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Module Details Modal */}
      {selectedModule && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-medium text-gray-900">{selectedModule.name}</h2>
              <Button variant="outline" onClick={() => setSelectedModule(null)}>
                ✕
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Module Info */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Module Information</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-normal text-gray-600">Description</label>
                    <p className="text-gray-900">{selectedModule.description}</p>
                  </div>
                  <div>
                    <label className="text-sm font-normal text-gray-600">Category</label>
                    <p className="text-gray-900">{selectedModule.category}</p>
                  </div>
                  <div>
                    <label className="text-sm font-normal text-gray-600">Version</label>
                    <p className="text-gray-900">{selectedModule.version}</p>
                  </div>
                  <div>
                    <label className="text-sm font-normal text-gray-600">Created By</label>
                    <p className="text-gray-900">{selectedModule.createdBy}</p>
                  </div>
                </div>
              </div>

              {/* Fields */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Module Fields</h3>
                <div className="space-y-2">
                  {selectedModule.fields.map((field) => (
                    <div key={field.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">{getFieldTypeIcon(field.type)}</span>
                        <div>
                          <div className="font-normal text-gray-900">{field.name}</div>
                          <div className="text-sm text-gray-600">{field.type}</div>
                        </div>
                      </div>
                      {field.required && (
                        <span className="text-xs text-red-600 font-normal">Required</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
              <Button variant="outline" onClick={() => setSelectedModule(null)}>
                Close
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Settings className="h-4 w-4 mr-2" />
                Edit Module
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
