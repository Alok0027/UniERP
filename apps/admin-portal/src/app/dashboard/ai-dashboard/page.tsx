'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import { Brain, TrendingUp, Users, AlertTriangle, BarChart3, Activity, Zap, Settings } from 'lucide-react'

interface AIModel {
  id: string
  name: string
  type: string
  accuracy: number
  lastTrained: string
  isActive: boolean
  predictions: any[]
}

export default function AIDashboardPage() {
  const [models, setModels] = useState<AIModel[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedModel, setSelectedModel] = useState<string | null>(null)

  useEffect(() => {
    fetchAIModels()
  }, [])

  const fetchAIModels = async () => {
    try {
      const response = await fetch('/api/ai')
      const data = await response.json()
      setModels(data)
    } catch (error) {
      console.error('Error fetching AI models:', error)
    } finally {
      setLoading(false)
    }
  }

  const aiInsights = [
    {
      title: 'Student Dropout Risk',
      value: '12 Students',
      change: '-15%',
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      description: 'High-risk students identified for intervention'
    },
    {
      title: 'Enrollment Prediction',
      value: '2,450 Students',
      change: '+8%',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      description: 'Predicted enrollment for next semester'
    },
    {
      title: 'Performance Trends',
      value: '85.2% Avg',
      change: '+3.2%',
      icon: BarChart3,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      description: 'Overall academic performance trend'
    },
    {
      title: 'Resource Optimization',
      value: '₹2.3L Saved',
      change: '+12%',
      icon: Zap,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      description: 'Cost savings through AI optimization'
    },
  ]

  const activeModels = [
    {
      name: 'Student Performance Predictor',
      type: 'REGRESSION',
      accuracy: 92.5,
      status: 'Active',
      lastPrediction: '2 hours ago'
    },
    {
      name: 'Dropout Risk Classifier',
      type: 'CLASSIFICATION',
      accuracy: 88.3,
      status: 'Active',
      lastPrediction: '4 hours ago'
    },
    {
      name: 'Course Recommendation Engine',
      type: 'CLUSTERING',
      accuracy: 85.7,
      status: 'Training',
      lastPrediction: '1 day ago'
    },
    {
      name: 'Attendance Pattern Analyzer',
      type: 'NLP',
      accuracy: 91.2,
      status: 'Active',
      lastPrediction: '30 minutes ago'
    }
  ]

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading AI Dashboard...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-medium">AI Dashboard</h1>
          <p className="text-muted-foreground">
            Artificial Intelligence insights and model management
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Model Settings
          </Button>
          <Button>
            <Brain className="w-4 h-4 mr-2" />
            Train New Model
          </Button>
        </div>
      </div>

      {/* AI Insights Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {aiInsights.map((insight, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-lg ${insight.bgColor}`}>
                  <insight.icon className={`h-6 w-6 ${insight.color}`} />
                </div>
                <span className={`text-sm font-normal ${
                  insight.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                }`}>
                  {insight.change}
                </span>
              </div>
              <div className="mt-4">
                <p className="text-sm font-normal text-gray-500">
                  {insight.title}
                </p>
                <p className="text-2xl font-medium">{insight.value}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {insight.description}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Active Models */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="w-5 h-5 mr-2" />
              Active AI Models
            </CardTitle>
            <CardDescription>
              Currently deployed machine learning models
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeModels.map((model, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-normal text-sm">{model.name}</h4>
                    <div className="flex items-center space-x-4 mt-1">
                      <span className="text-xs text-gray-500">Type: {model.type}</span>
                      <span className="text-xs text-gray-500">Accuracy: {model.accuracy}%</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                      Last prediction: {model.lastPrediction}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      model.status === 'Active' ? 'bg-green-100 text-green-800' :
                      model.status === 'Training' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {model.status}
                    </span>
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Prediction Analytics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Prediction Analytics
            </CardTitle>
            <CardDescription>
              Recent AI predictions and their outcomes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-normal text-sm">Student Performance Alert</h4>
                    <p className="text-xs text-gray-500 mt-1">
                      15 students predicted to need academic support
                    </p>
                  </div>
                  <span className="text-xs text-orange-600 bg-orange-50 px-2 py-1 rounded">
                    High Priority
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-gray-400">Confidence: 94.2%</span>
                  <Button variant="outline" size="sm">Take Action</Button>
                </div>
              </div>

              <div className="p-4 border rounded-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-normal text-sm">Enrollment Forecast</h4>
                    <p className="text-xs text-gray-500 mt-1">
                      Next semester enrollment: 2,450 students
                    </p>
                  </div>
                  <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded">
                    Normal
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-gray-400">Confidence: 87.8%</span>
                  <Button variant="outline" size="sm">View Details</Button>
                </div>
              </div>

              <div className="p-4 border rounded-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-normal text-sm">Resource Optimization</h4>
                    <p className="text-xs text-gray-500 mt-1">
                      Suggested classroom reallocation for efficiency
                    </p>
                  </div>
                  <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded">
                    Recommendation
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-gray-400">Potential savings: ₹1.2L</span>
                  <Button variant="outline" size="sm">Implement</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Model Training Status */}
      <Card>
        <CardHeader>
          <CardTitle>Model Training Pipeline</CardTitle>
          <CardDescription>
            Current training jobs and model performance metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-normal text-sm">Grade Prediction Model</h4>
                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                  Training
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span>Progress</span>
                  <span>75%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
                <p className="text-xs text-gray-500">ETA: 2 hours</p>
              </div>
            </div>

            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-normal text-sm">Attendance Predictor</h4>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                  Completed
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span>Accuracy</span>
                  <span>91.2%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '91%' }}></div>
                </div>
                <p className="text-xs text-gray-500">Deployed 1 hour ago</p>
              </div>
            </div>

            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-normal text-sm">Fee Default Predictor</h4>
                <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                  Queued
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span>Position</span>
                  <span>2nd in queue</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gray-400 h-2 rounded-full" style={{ width: '0%' }}></div>
                </div>
                <p className="text-xs text-gray-500">Waiting for resources</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
