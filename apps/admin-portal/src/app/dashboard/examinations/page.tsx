'use client'

import { useState } from 'react'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import { OnlineProctoring, QuestionBank, AutoGrading, ResultProcessing } from '@college-erp/ui'
import { Eye, Brain, BarChart3, FileText } from 'lucide-react'

export default function ExaminationsPage() {
  const [activeModule, setActiveModule] = useState<'proctoring' | 'questions' | 'grading' | 'results'>('proctoring')

  const modules = [
    {
      id: 'proctoring' as const,
      name: 'Online Proctoring',
      description: 'AI-powered exam monitoring and integrity checking',
      icon: Eye,
      color: 'bg-blue-500'
    },
    {
      id: 'questions' as const,
      name: 'Question Bank',
      description: 'Manage and organize exam questions by subject and difficulty',
      icon: FileText,
      color: 'bg-green-500'
    },
    {
      id: 'grading' as const,
      name: 'Auto Grading',
      description: 'Automated evaluation and instant feedback system',
      icon: Brain,
      color: 'bg-purple-500'
    },
    {
      id: 'results' as const,
      name: 'Result Processing',
      description: 'Process, analyze and publish examination results',
      icon: BarChart3,
      color: 'bg-orange-500'
    }
  ]

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'proctoring':
        return <OnlineProctoring examId="EXAM001" studentId="STU001" duration={120} />
      case 'questions':
        return <QuestionBank />
      case 'grading':
        return <AutoGrading examId="EXAM001" />
      case 'results':
        return <ResultProcessing examType="semester" academicYear="2023-2024" />
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-medium">Examination Management</h1>
          <p className="text-muted-foreground">
            Comprehensive examination system with AI-powered features
          </p>
        </div>
      </div>

      {/* Module Selection */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {modules.map((module) => {
          const Icon = module.icon
          return (
            <Card 
              key={module.id} 
              className={`cursor-pointer transition-all hover:shadow-md ${
                activeModule === module.id ? 'ring-2 ring-blue-500 bg-blue-50' : ''
              }`}
              onClick={() => setActiveModule(module.id)}
            >
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${module.color} text-white`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{module.name}</h3>
                    <p className="text-sm text-muted-foreground">{module.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Active Module Content */}
      <div className="min-h-[600px]">
        {renderActiveModule()}
      </div>
    </div>
  )
}

