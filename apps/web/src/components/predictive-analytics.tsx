'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import { TrendingUp, TrendingDown, AlertTriangle, Users, DollarSign, BookOpen, Brain, Target, Lightbulb } from 'lucide-react'

interface PredictionData {
  metric: string
  currentValue: number
  predictedValue: number
  trend: 'up' | 'down' | 'stable'
  confidence: number
  timeframe: string
  recommendations: string[]
}

interface StudentRisk {
  studentId: string
  studentName: string
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
  riskScore: number
  factors: {
    attendance: number
    grades: number
    engagement: number
    financial: number
  }
  recommendations: string[]
}

interface PredictiveAnalyticsProps {
  userRole: string
  className?: string
}

export default function PredictiveAnalytics({ userRole, className = '' }: PredictiveAnalyticsProps) {
  const [predictions, setPredictions] = useState<PredictionData[]>([])
  const [studentRisks, setStudentRisks] = useState<StudentRisk[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'predictions' | 'risks' | 'insights'>('predictions')

  useEffect(() => {
    loadPredictiveData()
  }, [])

  const loadPredictiveData = async () => {
    try {
      setLoading(true)
      
      // Load predictions
      const predictionsResponse = await fetch('/api/ai/predictions')
      if (predictionsResponse.ok) {
        const data = await predictionsResponse.json()
        setPredictions(data.predictions || [])
      }

      // Load student risk analysis (for admin/faculty)
      if (userRole === 'ADMIN' || userRole === 'FACULTY') {
        const risksResponse = await fetch('/api/ai/student-risks')
        if (risksResponse.ok) {
          const data = await risksResponse.json()
          setStudentRisks(data.risks || [])
        }
      }
    } catch (error) {
      console.error('Error loading predictive data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-600" />
      default:
        return <Target className="h-4 w-4 text-gray-600" />
    }
  }

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'low':
        return 'text-green-600 bg-green-100'
      case 'medium':
        return 'text-yellow-600 bg-yellow-100'
      case 'high':
        return 'text-orange-600 bg-orange-100'
      case 'critical':
        return 'text-red-600 bg-red-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-600'
    if (confidence >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  if (loading) {
    return (
      <div className={`p-6 ${className}`}>
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-32 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`p-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-medium text-gray-900 flex items-center">
            <Brain className="h-6 w-6 mr-2 text-blue-600" />
            Predictive Analytics
          </h2>
          <p className="text-gray-600">AI-powered insights and predictions</p>
        </div>
        <Button
          onClick={loadPredictiveData}
          className="bg-blue-600 hover:bg-blue-700 text-white"
        >
          <Brain className="h-4 w-4 mr-2" />
          Refresh Analysis
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 mb-6">
        <button
          onClick={() => setActiveTab('predictions')}
          className={`px-4 py-2 rounded-lg font-normal transition-colors ${
            activeTab === 'predictions'
              ? 'bg-blue-600 text-white'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
          }`}
        >
          Predictions
        </button>
        {(userRole === 'ADMIN' || userRole === 'FACULTY') && (
          <button
            onClick={() => setActiveTab('risks')}
            className={`px-4 py-2 rounded-lg font-normal transition-colors ${
              activeTab === 'risks'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            Student Risks
          </button>
        )}
        <button
          onClick={() => setActiveTab('insights')}
          className={`px-4 py-2 rounded-lg font-normal transition-colors ${
            activeTab === 'insights'
              ? 'bg-blue-600 text-white'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
          }`}
        >
          AI Insights
        </button>
      </div>

      {/* Predictions Tab */}
      {activeTab === 'predictions' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {predictions.map((prediction, index) => (
              <Card key={index} className="border-gray-200">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg text-gray-900">{prediction.metric}</CardTitle>
                    {getTrendIcon(prediction.trend)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Current vs Predicted */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Current</div>
                        <div className="text-xl font-medium text-gray-900">
                          {prediction.currentValue.toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Predicted</div>
                        <div className={`text-xl font-medium ${
                          prediction.trend === 'up' ? 'text-green-600' :
                          prediction.trend === 'down' ? 'text-red-600' :
                          'text-gray-900'
                        }`}>
                          {prediction.predictedValue.toLocaleString()}
                        </div>
                      </div>
                    </div>

                    {/* Confidence */}
                    <div>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-600">Confidence</span>
                        <span className={`font-normal ${getConfidenceColor(prediction.confidence)}`}>
                          {prediction.confidence}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            prediction.confidence >= 80 ? 'bg-green-500' :
                            prediction.confidence >= 60 ? 'bg-yellow-500' :
                            'bg-red-500'
                          }`}
                          style={{ width: `${prediction.confidence}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Timeframe */}
                    <div className="text-sm text-gray-600">
                      Timeframe: {prediction.timeframe}
                    </div>

                    {/* Recommendations */}
                    {prediction.recommendations.length > 0 && (
                      <div>
                        <div className="text-sm font-normal text-gray-700 mb-2">Recommendations:</div>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {prediction.recommendations.slice(0, 2).map((rec, i) => (
                            <li key={i} className="flex items-start">
                              <Lightbulb className="h-3 w-3 text-yellow-500 mt-0.5 mr-1 flex-shrink-0" />
                              {rec}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {predictions.length === 0 && (
            <div className="text-center py-12">
              <Brain className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-normal text-gray-900 mb-2">No Predictions Available</h3>
              <p className="text-gray-600">AI predictions will appear here once enough data is collected.</p>
            </div>
          )}
        </div>
      )}

      {/* Student Risks Tab */}
      {activeTab === 'risks' && (userRole === 'ADMIN' || userRole === 'FACULTY') && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {studentRisks.map((risk, index) => (
              <Card key={index} className="border-gray-200">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg text-gray-900">{risk.studentName}</CardTitle>
                      <p className="text-sm text-gray-600">ID: {risk.studentId}</p>
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-sm font-normal ${getRiskColor(risk.riskLevel)}`}>
                        {risk.riskLevel.toUpperCase()} RISK
                      </span>
                      <div className="text-sm text-gray-600 mt-1">
                        Score: {risk.riskScore}/100
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Risk Factors */}
                    <div>
                      <div className="text-sm font-normal text-gray-700 mb-3">Risk Factors:</div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Attendance</span>
                          <div className="flex items-center">
                            <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  risk.factors.attendance >= 75 ? 'bg-green-500' :
                                  risk.factors.attendance >= 60 ? 'bg-yellow-500' :
                                  'bg-red-500'
                                }`}
                                style={{ width: `${risk.factors.attendance}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-normal">{risk.factors.attendance}%</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Grades</span>
                          <div className="flex items-center">
                            <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  risk.factors.grades >= 75 ? 'bg-green-500' :
                                  risk.factors.grades >= 60 ? 'bg-yellow-500' :
                                  'bg-red-500'
                                }`}
                                style={{ width: `${risk.factors.grades}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-normal">{risk.factors.grades}%</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Engagement</span>
                          <div className="flex items-center">
                            <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  risk.factors.engagement >= 75 ? 'bg-green-500' :
                                  risk.factors.engagement >= 60 ? 'bg-yellow-500' :
                                  'bg-red-500'
                                }`}
                                style={{ width: `${risk.factors.engagement}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-normal">{risk.factors.engagement}%</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Financial</span>
                          <div className="flex items-center">
                            <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  risk.factors.financial >= 75 ? 'bg-green-500' :
                                  risk.factors.financial >= 60 ? 'bg-yellow-500' :
                                  'bg-red-500'
                                }`}
                                style={{ width: `${risk.factors.financial}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-normal">{risk.factors.financial}%</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Recommendations */}
                    {risk.recommendations.length > 0 && (
                      <div>
                        <div className="text-sm font-normal text-gray-700 mb-2">Recommended Actions:</div>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {risk.recommendations.slice(0, 3).map((rec, i) => (
                            <li key={i} className="flex items-start">
                              <AlertTriangle className="h-3 w-3 text-orange-500 mt-0.5 mr-1 flex-shrink-0" />
                              {rec}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex space-x-2 pt-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        View Profile
                      </Button>
                      <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
                        Contact Student
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {studentRisks.length === 0 && (
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-normal text-gray-900 mb-2">No High-Risk Students</h3>
              <p className="text-gray-600">All students are performing well. Risk analysis will appear here if intervention is needed.</p>
            </div>
          )}
        </div>
      )}

      {/* AI Insights Tab */}
      {activeTab === 'insights' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Mock AI Insights */}
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900 flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                  Performance Trends
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <div className="font-normal text-green-900">Overall grades improving</div>
                      <div className="text-sm text-green-700">15% increase in average scores</div>
                    </div>
                    <div className="text-2xl font-medium text-green-600">+15%</div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div>
                      <div className="font-normal text-blue-900">Attendance stabilizing</div>
                      <div className="text-sm text-blue-700">Consistent 85% average</div>
                    </div>
                    <div className="text-2xl font-medium text-blue-600">85%</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900 flex items-center">
                  <DollarSign className="h-5 w-5 mr-2 text-purple-600" />
                  Financial Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                    <div>
                      <div className="font-normal text-purple-900">Fee collection rate</div>
                      <div className="text-sm text-purple-700">Above target by 5%</div>
                    </div>
                    <div className="text-2xl font-medium text-purple-600">92%</div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                    <div>
                      <div className="font-normal text-yellow-900">Payment delays</div>
                      <div className="text-sm text-yellow-700">12 students need follow-up</div>
                    </div>
                    <div className="text-2xl font-medium text-yellow-600">12</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900 flex items-center">
                  <BookOpen className="h-5 w-5 mr-2 text-indigo-600" />
                  Academic Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-indigo-50 rounded-lg">
                    <div>
                      <div className="font-normal text-indigo-900">Library usage</div>
                      <div className="text-sm text-indigo-700">Peak hours: 2-4 PM</div>
                    </div>
                    <div className="text-2xl font-medium text-indigo-600">78%</div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                    <div>
                      <div className="font-normal text-orange-900">Course popularity</div>
                      <div className="text-sm text-orange-700">CS courses in high demand</div>
                    </div>
                    <div className="text-2xl font-medium text-orange-600">+25%</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900 flex items-center">
                  <Brain className="h-5 w-5 mr-2 text-pink-600" />
                  AI Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-pink-50 rounded-lg">
                    <div className="font-normal text-pink-900 mb-1">Optimize class schedules</div>
                    <div className="text-sm text-pink-700">Move popular courses to larger rooms</div>
                  </div>
                  <div className="p-3 bg-teal-50 rounded-lg">
                    <div className="font-normal text-teal-900 mb-1">Increase library hours</div>
                    <div className="text-sm text-teal-700">High demand during evening hours</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
