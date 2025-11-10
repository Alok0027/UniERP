'use client'

import { useState } from 'react'
import { 
  Award, 
  TrendingUp, 
  Target, 
  BarChart3, 
  Calendar, 
  CheckCircle, 
  AlertCircle, 
  Clock,
  Star,
  Trophy,
  FileText,
  Download,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../ui/card'
import { Button } from '../../ui/button'
import { Badge } from '../../ui/badge'
import { Progress } from '../../ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../ui/table'

interface AccreditationBody {
  id: string
  name: string
  type: 'NAAC' | 'NBA' | 'AICTE' | 'UGC' | 'NIRF'
  currentGrade: string
  validUntil: string
  lastAssessment: string
  nextAssessment: string
  status: 'active' | 'expired' | 'pending' | 'under-review'
  score: number
  maxScore: number
}

interface Criterion {
  id: string
  name: string
  category: string
  currentScore: number
  targetScore: number
  maxScore: number
  weightage: number
  status: 'achieved' | 'on-track' | 'at-risk' | 'critical'
  lastUpdated: string
  trend: 'up' | 'down' | 'stable'
}

interface Benchmark {
  id: string
  name: string
  category: string
  ourValue: number
  industryAverage: number
  topPerformer: number
  unit: string
  ranking: number
  totalInstitutions: number
}

export function AccreditationTracking() {
  const [selectedBody, setSelectedBody] = useState<string>('all')

  const accreditationBodies: AccreditationBody[] = [
    {
      id: '1',
      name: 'NAAC Accreditation',
      type: 'NAAC',
      currentGrade: 'A++',
      validUntil: '2027-03-15',
      lastAssessment: '2022-03-15',
      nextAssessment: '2027-03-15',
      status: 'active',
      score: 3.65,
      maxScore: 4.0
    },
    {
      id: '2',
      name: 'NBA Accreditation - Computer Science',
      type: 'NBA',
      currentGrade: 'Tier-I',
      validUntil: '2025-06-30',
      lastAssessment: '2022-06-30',
      nextAssessment: '2025-06-30',
      status: 'active',
      score: 750,
      maxScore: 1000
    },
    {
      id: '3',
      name: 'NIRF Ranking',
      type: 'NIRF',
      currentGrade: 'Band 51-100',
      validUntil: '2024-12-31',
      lastAssessment: '2023-12-31',
      nextAssessment: '2024-12-31',
      status: 'under-review',
      score: 45.2,
      maxScore: 100
    }
  ]

  const criteria: Criterion[] = [
    {
      id: '1',
      name: 'Teaching, Learning & Resources',
      category: 'NAAC',
      currentScore: 85,
      targetScore: 90,
      maxScore: 100,
      weightage: 30,
      status: 'on-track',
      lastUpdated: '2024-01-15',
      trend: 'up'
    },
    {
      id: '2',
      name: 'Research & Professional Practice',
      category: 'NAAC',
      currentScore: 78,
      targetScore: 85,
      maxScore: 100,
      weightage: 25,
      status: 'at-risk',
      lastUpdated: '2024-01-10',
      trend: 'stable'
    },
    {
      id: '3',
      name: 'Graduation Outcomes',
      category: 'NAAC',
      currentScore: 92,
      targetScore: 95,
      maxScore: 100,
      weightage: 20,
      status: 'achieved',
      lastUpdated: '2024-01-20',
      trend: 'up'
    }
  ]

  const benchmarks: Benchmark[] = [
    {
      id: '1',
      name: 'Student-Faculty Ratio',
      category: 'Academic',
      ourValue: 15,
      industryAverage: 18,
      topPerformer: 12,
      unit: ':1',
      ranking: 25,
      totalInstitutions: 150
    },
    {
      id: '2',
      name: 'PhD Faculty Percentage',
      category: 'Faculty',
      ourValue: 68,
      industryAverage: 55,
      topPerformer: 85,
      unit: '%',
      ranking: 18,
      totalInstitutions: 150
    },
    {
      id: '3',
      name: 'Research Publications per Faculty',
      category: 'Research',
      ourValue: 2.4,
      industryAverage: 1.8,
      topPerformer: 4.2,
      unit: 'papers',
      ranking: 22,
      totalInstitutions: 150
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'achieved': return 'bg-green-100 text-green-800'
      case 'on-track': return 'bg-blue-100 text-blue-800'
      case 'at-risk': return 'bg-yellow-100 text-yellow-800'
      case 'critical': return 'bg-red-100 text-red-800'
      case 'active': return 'bg-green-100 text-green-800'
      case 'expired': return 'bg-red-100 text-red-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'under-review': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-medium tracking-tight">Accreditation Tracking</h2>
          <p className="text-muted-foreground">
            Monitor accreditation status, metrics, and benchmarking
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
          <Button>
            <RefreshCw className="mr-2 h-4 w-4" />
            Sync Data
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Active Accreditations</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">
              {accreditationBodies.filter(b => b.status === 'active').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Current valid certifications
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Overall Score</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">3.65/4.0</div>
            <p className="text-xs text-muted-foreground">
              NAAC Grade A++
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">NIRF Ranking</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">75</div>
            <p className="text-xs text-muted-foreground">
              Band 51-100 (Engineering)
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Criteria Met</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">
              {criteria.filter(c => c.status === 'achieved').length}/{criteria.length}
            </div>
            <p className="text-xs text-muted-foreground">
              Target achievement rate
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="accreditations" className="space-y-4">
        <TabsList>
          <TabsTrigger value="accreditations">Accreditations</TabsTrigger>
          <TabsTrigger value="criteria">Criteria Tracking</TabsTrigger>
          <TabsTrigger value="benchmarks">Benchmarking</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="accreditations" className="space-y-4">
          {/* Accreditation Bodies */}
          <div className="grid gap-4">
            {accreditationBodies.map((body) => (
              <Card key={body.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center">
                      <Award className="mr-2 h-5 w-5" />
                      {body.name}
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(body.status)}>
                        {body.status}
                      </Badge>
                      <Badge variant="outline">
                        {body.currentGrade}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <span className="text-sm font-normal">Score:</span>
                      <p className="text-lg font-medium">{body.score}/{body.maxScore}</p>
                    </div>
                    <div>
                      <span className="text-sm font-normal">Valid Until:</span>
                      <p className="text-sm">{new Date(body.validUntil).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <span className="text-sm font-normal">Last Assessment:</span>
                      <p className="text-sm">{new Date(body.lastAssessment).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <span className="text-sm font-normal">Next Assessment:</span>
                      <p className="text-sm">{new Date(body.nextAssessment).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Progress</span>
                      <span>{Math.round((body.score / body.maxScore) * 100)}%</span>
                    </div>
                    <Progress value={(body.score / body.maxScore) * 100} className="h-2" />
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm">
                      <FileText className="mr-1 h-4 w-4" />
                      View Details
                    </Button>
                    <Button size="sm" variant="outline">
                      <Download className="mr-1 h-4 w-4" />
                      Download Certificate
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="criteria" className="space-y-4">
          {/* Criteria Tracking */}
          <Card>
            <CardHeader>
              <CardTitle>Performance Criteria</CardTitle>
              <CardDescription>
                Track progress against accreditation criteria and targets
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {criteria.map((criterion) => (
                  <div key={criterion.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <h4 className="font-normal">{criterion.name}</h4>
                        <Badge className={getStatusColor(criterion.status)}>
                          {criterion.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">
                          Weightage: {criterion.weightage}%
                        </span>
                        {criterion.trend === 'up' && <TrendingUp className="h-4 w-4 text-green-600" />}
                        {criterion.trend === 'down' && <TrendingUp className="h-4 w-4 text-red-600 rotate-180" />}
                        {criterion.trend === 'stable' && <BarChart3 className="h-4 w-4 text-blue-600" />}
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mb-3">
                      <div>
                        <span className="text-sm text-muted-foreground">Current:</span>
                        <p className="font-normal">{criterion.currentScore}/{criterion.maxScore}</p>
                      </div>
                      <div>
                        <span className="text-sm text-muted-foreground">Target:</span>
                        <p className="font-normal">{criterion.targetScore}/{criterion.maxScore}</p>
                      </div>
                      <div>
                        <span className="text-sm text-muted-foreground">Last Updated:</span>
                        <p className="text-sm">{new Date(criterion.lastUpdated).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Current Progress</span>
                        <span>{Math.round((criterion.currentScore / criterion.maxScore) * 100)}%</span>
                      </div>
                      <Progress value={(criterion.currentScore / criterion.maxScore) * 100} className="h-2" />
                      <div className="flex justify-between text-sm">
                        <span>Target Progress</span>
                        <span>{Math.round((criterion.targetScore / criterion.maxScore) * 100)}%</span>
                      </div>
                      <Progress value={(criterion.targetScore / criterion.maxScore) * 100} className="h-2 opacity-50" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="benchmarks" className="space-y-4">
          {/* Benchmarking */}
          <Card>
            <CardHeader>
              <CardTitle>Industry Benchmarks</CardTitle>
              <CardDescription>
                Compare performance against industry standards and top performers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Metric</TableHead>
                      <TableHead>Our Value</TableHead>
                      <TableHead>Industry Average</TableHead>
                      <TableHead>Top Performer</TableHead>
                      <TableHead>Ranking</TableHead>
                      <TableHead>Performance</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {benchmarks.map((benchmark) => (
                      <TableRow key={benchmark.id}>
                        <TableCell>
                          <div>
                            <div className="font-normal">{benchmark.name}</div>
                            <div className="text-sm text-muted-foreground">{benchmark.category}</div>
                          </div>
                        </TableCell>
                        <TableCell className="font-normal">
                          {benchmark.ourValue}{benchmark.unit}
                        </TableCell>
                        <TableCell>
                          {benchmark.industryAverage}{benchmark.unit}
                        </TableCell>
                        <TableCell>
                          {benchmark.topPerformer}{benchmark.unit}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            #{benchmark.ranking} of {benchmark.totalInstitutions}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {benchmark.ourValue > benchmark.industryAverage ? (
                              <Badge className="bg-green-100 text-green-800">Above Average</Badge>
                            ) : (
                              <Badge className="bg-yellow-100 text-yellow-800">Below Average</Badge>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          {/* Analytics Dashboard */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Accreditation Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {accreditationBodies.map((body) => (
                    <div key={body.id} className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <p className="font-normal">{body.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Next: {new Date(body.nextAssessment).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge className={getStatusColor(body.status)}>
                        {body.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Criteria Achieved</span>
                    <span className="font-normal">
                      {criteria.filter(c => c.status === 'achieved').length}/{criteria.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">On Track</span>
                    <span className="font-normal">
                      {criteria.filter(c => c.status === 'on-track').length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">At Risk</span>
                    <span className="font-normal">
                      {criteria.filter(c => c.status === 'at-risk').length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Critical</span>
                    <span className="font-normal">
                      {criteria.filter(c => c.status === 'critical').length}
                    </span>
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
