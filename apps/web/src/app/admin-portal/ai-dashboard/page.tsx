'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import { Brain, TrendingUp, Users, BookOpen, DollarSign, MessageCircle, Zap, BarChart3, Target, Lightbulb } from 'lucide-react'

interface AIInsight {
  id: string
  title: string
  description: string
  category: 'academic' | 'financial' | 'operational' | 'predictive'
  confidence: number
  impact: 'high' | 'medium' | 'low'
  recommendation: string
  data: any
}

interface Prediction {
  id: string
  metric: string
  currentValue: number
  predictedValue: number
  timeframe: string
  accuracy: number
  trend: 'up' | 'down' | 'stable'
}

export default function AIDashboardPage() {
  const [insights, setInsights] = useState<AIInsight[]>([])
  const [predictions, setPredictions] = useState<Prediction[]>([])
  const [activeTab, setActiveTab] = useState<'overview' | 'insights' | 'predictions' | 'analytics' | 'automation'>('overview')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const mockInsights: AIInsight[] = [
      {
        id: '1',
        title: 'Student Dropout Risk Alert',
        description: '15 students identified with high dropout probability based on attendance and grade patterns',
        category: 'academic',
        confidence: 87,
        impact: 'high',
        recommendation: 'Implement targeted intervention programs for at-risk students',
        data: { studentsAtRisk: 15, averageAttendance: 65, averageGrade: 'C' }
      },
      {
        id: '2',
        title: 'Fee Collection Optimization',
        description: 'AI suggests optimal payment reminder timing to increase collection rate by 23%',
        category: 'financial',
        confidence: 92,
        impact: 'high',
        recommendation: 'Send payment reminders 7 days before due date with personalized messaging',
        data: { currentCollectionRate: 78, projectedIncrease: 23 }
      },
      {
        id: '3',
        title: 'Library Resource Demand',
        description: 'Predicted 40% increase in computer science book demand next semester',
        category: 'operational',
        confidence: 76,
        impact: 'medium',
        recommendation: 'Order additional CS textbooks and digital resources before semester start',
        data: { currentBooks: 150, recommendedIncrease: 60 }
      },
      {
        id: '4',
        title: 'Faculty Workload Balance',
        description: 'Uneven teaching load distribution detected across departments',
        category: 'operational',
        confidence: 84,
        impact: 'medium',
        recommendation: 'Redistribute courses to balance faculty workload and improve satisfaction',
        data: { overloadedFaculty: 8, underutilizedFaculty: 5 }
      }
    ]

    const mockPredictions: Prediction[] = [
      {
        id: '1',
        metric: 'Student Enrollment',
        currentValue: 1250,
        predictedValue: 1380,
        timeframe: 'Next Academic Year',
        accuracy: 89,
        trend: 'up'
      },
      {
        id: '2',
        metric: 'Average CGPA',
        currentValue: 7.8,
        predictedValue: 8.1,
        timeframe: 'End of Semester',
        accuracy: 82,
        trend: 'up'
      },
      {
        id: '3',
        metric: 'Fee Collection Rate',
        currentValue: 78,
        predictedValue: 85,
        timeframe: 'Next Quarter',
        accuracy: 91,
        trend: 'up'
      },
      {
        id: '4',
        metric: 'Library Utilization',
        currentValue: 65,
        predictedValue: 72,
        timeframe: 'Next Month',
        accuracy: 76,
        trend: 'up'
      }
    ]

    setTimeout(() => {
      setInsights(mockInsights)
      setPredictions(mockPredictions)
      setLoading(false)
    }, 1000)
  }, [])

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-red-600 bg-red-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'low': return 'text-green-600 bg-green-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'academic': return 'text-blue-600 bg-blue-100'
      case 'financial': return 'text-green-600 bg-green-100'
      case 'operational': return 'text-purple-600 bg-purple-100'
      case 'predictive': return 'text-orange-600 bg-orange-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-green-600" />
      case 'down': return <TrendingUp className="h-4 w-4 text-red-600 rotate-180" />
      case 'stable': return <BarChart3 className="h-4 w-4 text-gray-600" />
      default: return <BarChart3 className="h-4 w-4 text-gray-600" />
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
              <Brain className="h-6 w-6 mr-2 text-blue-600" />
              AI Dashboard
            </h1>
            <p className="text-gray-600 mt-1">Intelligent insights and predictive analytics for institutional management</p>
          </div>
          <div className="flex space-x-2">
            <Button className="bg-purple-600 hover:bg-purple-700 text-white">
              <Zap className="h-4 w-4 mr-2" />
              Run Analysis
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Target className="h-4 w-4 mr-2" />
              Configure AI
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <div className="flex space-x-4">
          {[
            { id: 'overview', label: 'AI Overview' },
            { id: 'insights', label: 'Smart Insights' },
            { id: 'predictions', label: 'Predictions' },
            { id: 'analytics', label: 'Advanced Analytics' },
            { id: 'automation', label: 'AI Automation' }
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
            {/* AI Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Active AI Models</p>
                      <p className="text-2xl font-medium text-blue-600">12</p>
                    </div>
                    <Brain className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Insights Generated</p>
                      <p className="text-2xl font-medium text-green-600">{insights.length}</p>
                    </div>
                    <Lightbulb className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Prediction Accuracy</p>
                      <p className="text-2xl font-medium text-purple-600">87%</p>
                    </div>
                    <Target className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Automated Tasks</p>
                      <p className="text-2xl font-medium text-orange-600">28</p>
                    </div>
                    <Zap className="h-8 w-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Key Insights Summary */}
            <Card className="border-gray-200 mb-8">
              <CardHeader>
                <CardTitle className="text-gray-900">Key AI Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {insights.slice(0, 4).map((insight) => (
                    <div key={insight.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900">{insight.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{insight.description}</p>
                        </div>
                        <div className="flex flex-col items-end space-y-1">
                          <span className={`px-2 py-1 rounded-full text-xs font-normal ${getCategoryColor(insight.category)}`}>
                            {insight.category.toUpperCase()}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-normal ${getImpactColor(insight.impact)}`}>
                            {insight.impact.toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <div className="mb-3">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-gray-600">Confidence</span>
                          <span className="font-normal">{insight.confidence}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${insight.confidence}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="text-sm text-gray-700 bg-blue-50 p-3 rounded-lg">
                        <strong>Recommendation:</strong> {insight.recommendation}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* AI-Powered Quick Actions */}
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900">AI-Powered Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button variant="outline" className="h-20 flex-col">
                    <Users className="h-6 w-6 mb-2" />
                    Student Risk Analysis
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <DollarSign className="h-6 w-6 mb-2" />
                    Revenue Optimization
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <BookOpen className="h-6 w-6 mb-2" />
                    Course Recommendations
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <MessageCircle className="h-6 w-6 mb-2" />
                    Smart Notifications
                  </Button>
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {activeTab === 'insights' && (
          <div className="space-y-6">
            {insights.map((insight) => (
              <Card key={insight.id} className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{insight.title}</h3>
                      <p className="text-gray-600 mb-4">{insight.description}</p>
                    </div>
                    <div className="flex flex-col items-end space-y-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-normal ${getCategoryColor(insight.category)}`}>
                        {insight.category.toUpperCase()}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-sm font-normal ${getImpactColor(insight.impact)}`}>
                        {insight.impact.toUpperCase()} IMPACT
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-sm text-gray-600 mb-1">Confidence Level</div>
                      <div className="text-2xl font-medium text-blue-600">{insight.confidence}%</div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${insight.confidence}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    {Object.entries(insight.data).map(([key, value], index) => (
                      <div key={index} className="bg-gray-50 p-4 rounded-lg">
                        <div className="text-sm text-gray-600 mb-1">{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</div>
                        <div className="text-2xl font-medium text-gray-900">{value}</div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <Lightbulb className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <div className="font-normal text-blue-900 mb-1">AI Recommendation</div>
                        <div className="text-blue-800">{insight.recommendation}</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-3 mt-4">
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                      Implement Recommendation
                    </Button>
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                    <Button size="sm" variant="outline">
                      Export Report
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'predictions' && (
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-gray-900">AI Predictions & Forecasting</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {predictions.map((prediction) => (
                  <div key={prediction.id} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">{prediction.metric}</h3>
                      <div className="flex items-center space-x-2">
                        {getTrendIcon(prediction.trend)}
                        <span className="text-sm text-gray-600">{prediction.timeframe}</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <div className="text-sm text-gray-600">Current Value</div>
                        <div className="text-2xl font-medium text-gray-900">{prediction.currentValue}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Predicted Value</div>
                        <div className={`text-2xl font-medium ${
                          prediction.trend === 'up' ? 'text-green-600' : 
                          prediction.trend === 'down' ? 'text-red-600' : 
                          'text-gray-600'
                        }`}>
                          {prediction.predictedValue}
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-gray-600">Prediction Accuracy</span>
                        <span className="font-normal">{prediction.accuracy}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full"
                          style={{ width: `${prediction.accuracy}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className={`text-sm font-normal ${
                        prediction.trend === 'up' ? 'text-green-600' : 
                        prediction.trend === 'down' ? 'text-red-600' : 
                        'text-gray-600'
                      }`}>
                        {prediction.trend === 'up' ? '↗ Increasing' : 
                         prediction.trend === 'down' ? '↘ Decreasing' : 
                         '→ Stable'}
                      </div>
                      <Button size="sm" variant="outline">
                        View Analysis
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900">Advanced AI Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-6 border border-gray-200 rounded-lg">
                    <BarChart3 className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Performance Analytics</h3>
                    <p className="text-gray-600 mb-4">Deep dive into institutional performance metrics</p>
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                      Analyze Performance
                    </Button>
                  </div>
                  
                  <div className="text-center p-6 border border-gray-200 rounded-lg">
                    <Users className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Student Behavior</h3>
                    <p className="text-gray-600 mb-4">AI-powered student engagement analysis</p>
                    <Button className="bg-green-600 hover:bg-green-700 text-white">
                      Analyze Behavior
                    </Button>
                  </div>
                  
                  <div className="text-center p-6 border border-gray-200 rounded-lg">
                    <TrendingUp className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Trend Analysis</h3>
                    <p className="text-gray-600 mb-4">Identify patterns and emerging trends</p>
                    <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                      Analyze Trends
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'automation' && (
          <div className="space-y-6">
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900">AI Automation Hub</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-normal text-gray-900">Smart Fee Reminders</div>
                      <div className="text-sm text-gray-600">Automatically send personalized payment reminders</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-green-600 font-normal">Active</span>
                      <Button size="sm" variant="outline">Configure</Button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-normal text-gray-900">Attendance Alerts</div>
                      <div className="text-sm text-gray-600">Auto-notify parents of low attendance</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-green-600 font-normal">Active</span>
                      <Button size="sm" variant="outline">Configure</Button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-normal text-gray-900">Grade Analysis</div>
                      <div className="text-sm text-gray-600">Automatically flag students needing intervention</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600 font-normal">Inactive</span>
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">Enable</Button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-normal text-gray-900">Resource Optimization</div>
                      <div className="text-sm text-gray-600">Auto-adjust resource allocation based on usage</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600 font-normal">Inactive</span>
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">Enable</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
