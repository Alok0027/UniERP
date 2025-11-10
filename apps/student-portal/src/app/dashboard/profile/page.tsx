'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button, Input, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import { Label } from '@college-erp/ui'
import { Badge } from '@college-erp/ui'
import { User, Mail, Phone, MapPin, Calendar, Edit, Save, X, Camera, Download } from 'lucide-react'
import toast from 'react-hot-toast'

const profileSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Invalid phone number'),
  dateOfBirth: z.string(),
  bloodGroup: z.string(),
  address: z.object({
    street: z.string().min(1, 'Street is required'),
    city: z.string().min(1, 'City is required'),
    state: z.string().min(1, 'State is required'),
    pincode: z.string().regex(/^\d{6}$/, 'Invalid pincode'),
  }),
  emergencyContact: z.object({
    name: z.string().min(1, 'Emergency contact name is required'),
    relation: z.string().min(1, 'Relation is required'),
    phone: z.string().regex(/^[6-9]\d{9}$/, 'Invalid phone number'),
  })
})

type ProfileFormData = z.infer<typeof profileSchema>

export default function StudentProfilePage() {
  const { data: session } = useSession()
  const [isEditing, setIsEditing] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Mock student data - would come from API
  const studentData = {
    studentId: 'CSE21001',
    admissionNumber: 'ADM2021001',
    firstName: 'Arjun',
    lastName: 'Mehta',
    email: 'arjun.mehta@student.college.edu',
    phone: '9876543210',
    course: 'B.Tech Computer Science',
    semester: 6,
    section: 'A',
    batch: '2021-2025',
    category: 'GENERAL',
    dateOfBirth: '2003-05-15',
    bloodGroup: 'B+',
    nationality: 'Indian',
    religion: 'Hinduism',
    address: {
      street: '123 Main Street',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001'
    },
    emergencyContact: {
      name: 'Suresh Mehta',
      relation: 'Father',
      phone: '9876543211'
    },
    admissionDate: '2021-07-01',
    cgpa: 8.7,
    attendancePercentage: 92.5,
    status: 'ACTIVE'
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: studentData
  })

  const onSubmit = async (data: ProfileFormData) => {
    setIsLoading(true)
    try {
      // API call to update profile
      await new Promise(resolve => setTimeout(resolve, 1000)) // Mock delay
      toast.success('Profile updated successfully!')
      setIsEditing(false)
    } catch (error) {
      toast.error('Failed to update profile')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    reset(studentData)
    setIsEditing(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-medium">My Profile</h1>
          <p className="text-muted-foreground">Manage your personal information and academic details</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Download ID Card
          </Button>
          {!isEditing ? (
            <Button onClick={() => setIsEditing(true)}>
              <Edit className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          ) : (
            <div className="flex space-x-2">
              <Button variant="outline" onClick={handleCancel}>
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
              <Button onClick={handleSubmit(onSubmit)} disabled={isLoading}>
                <Save className="w-4 h-4 mr-2" />
                {isLoading ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Picture and Basic Info */}
        <Card>
          <CardHeader>
            <CardTitle>Profile Picture</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <div className="relative inline-block">
              <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center text-4xl font-medium text-green-600 mx-auto mb-4">
                {studentData.firstName.charAt(0)}{studentData.lastName.charAt(0)}
              </div>
              {isEditing && (
                <button className="absolute bottom-0 right-0 bg-green-600 text-white p-2 rounded-full hover:bg-green-700">
                  <Camera className="w-4 h-4" />
                </button>
              )}
            </div>
            <h3 className="text-xl font-semibold">{studentData.firstName} {studentData.lastName}</h3>
            <p className="text-muted-foreground">{studentData.studentId}</p>
            <div className="mt-4 space-y-2">
              <Badge variant="secondary">{studentData.course}</Badge>
              <Badge variant="outline">Semester {studentData.semester}</Badge>
              <Badge variant={studentData.status === 'ACTIVE' ? 'default' : 'destructive'}>
                {studentData.status}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Academic Information */}
        <Card>
          <CardHeader>
            <CardTitle>Academic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <Label className="text-muted-foreground">Student ID</Label>
                <p className="font-normal">{studentData.studentId}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Admission No.</Label>
                <p className="font-normal">{studentData.admissionNumber}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Course</Label>
                <p className="font-normal">{studentData.course}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Batch</Label>
                <p className="font-normal">{studentData.batch}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Semester</Label>
                <p className="font-normal">{studentData.semester}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Section</Label>
                <p className="font-normal">{studentData.section}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Category</Label>
                <p className="font-normal">{studentData.category}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Admission Date</Label>
                <p className="font-normal">{new Date(studentData.admissionDate).toLocaleDateString()}</p>
              </div>
            </div>
            
            <div className="pt-4 border-t">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-medium text-green-600">{studentData.cgpa}</div>
                  <div className="text-sm text-muted-foreground">Current CGPA</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-medium text-blue-600">{studentData.attendancePercentage}%</div>
                  <div className="text-sm text-muted-foreground">Attendance</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Credits Completed</span>
                <span className="font-normal">120/160</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Current Semester Credits</span>
                <span className="font-normal">20</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Pending Assignments</span>
                <span className="font-normal text-yellow-600">3</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Library Books</span>
                <span className="font-normal">2</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Fee Status</span>
                <Badge variant="default" className="bg-green-600">Paid</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Personal Information Form */}
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>
            {isEditing ? 'Update your personal details' : 'Your personal information on file'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  {...register('firstName')}
                  disabled={!isEditing}
                  className={errors.firstName ? 'border-red-500' : ''}
                />
                {errors.firstName && (
                  <p className="text-sm text-red-500 mt-1">{errors.firstName.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  {...register('lastName')}
                  disabled={!isEditing}
                  className={errors.lastName ? 'border-red-500' : ''}
                />
                {errors.lastName && (
                  <p className="text-sm text-red-500 mt-1">{errors.lastName.message}</p>
                )}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  value={studentData.email}
                  disabled
                  className="bg-gray-50"
                />
                <p className="text-xs text-muted-foreground mt-1">Email cannot be changed</p>
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  {...register('phone')}
                  disabled={!isEditing}
                  className={errors.phone ? 'border-red-500' : ''}
                />
                {errors.phone && (
                  <p className="text-sm text-red-500 mt-1">{errors.phone.message}</p>
                )}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  {...register('dateOfBirth')}
                  disabled={!isEditing}
                />
              </div>
              <div>
                <Label htmlFor="bloodGroup">Blood Group</Label>
                <select
                  id="bloodGroup"
                  {...register('bloodGroup')}
                  disabled={!isEditing}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-normal placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">Select Blood Group</option>
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(group => (
                    <option key={group} value={group}>{group}</option>
                  ))}
                </select>
              </div>
              <div>
                <Label>Nationality</Label>
                <Input value={studentData.nationality} disabled className="bg-gray-50" />
              </div>
            </div>

            {/* Address */}
            <div className="space-y-4">
              <h3 className="text-lg font-normal">Address</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2">
                  <Label htmlFor="street">Street Address</Label>
                  <Input
                    id="street"
                    {...register('address.street')}
                    disabled={!isEditing}
                    className={errors.address?.street ? 'border-red-500' : ''}
                  />
                  {errors.address?.street && (
                    <p className="text-sm text-red-500 mt-1">{errors.address.street.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    {...register('address.city')}
                    disabled={!isEditing}
                    className={errors.address?.city ? 'border-red-500' : ''}
                  />
                  {errors.address?.city && (
                    <p className="text-sm text-red-500 mt-1">{errors.address.city.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state"
                    {...register('address.state')}
                    disabled={!isEditing}
                    className={errors.address?.state ? 'border-red-500' : ''}
                  />
                  {errors.address?.state && (
                    <p className="text-sm text-red-500 mt-1">{errors.address.state.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="pincode">Pincode</Label>
                  <Input
                    id="pincode"
                    {...register('address.pincode')}
                    disabled={!isEditing}
                    className={errors.address?.pincode ? 'border-red-500' : ''}
                  />
                  {errors.address?.pincode && (
                    <p className="text-sm text-red-500 mt-1">{errors.address.pincode.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="space-y-4">
              <h3 className="text-lg font-normal">Emergency Contact</h3>
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <Label htmlFor="emergencyName">Name</Label>
                  <Input
                    id="emergencyName"
                    {...register('emergencyContact.name')}
                    disabled={!isEditing}
                    className={errors.emergencyContact?.name ? 'border-red-500' : ''}
                  />
                  {errors.emergencyContact?.name && (
                    <p className="text-sm text-red-500 mt-1">{errors.emergencyContact.name.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="emergencyRelation">Relation</Label>
                  <Input
                    id="emergencyRelation"
                    {...register('emergencyContact.relation')}
                    disabled={!isEditing}
                    className={errors.emergencyContact?.relation ? 'border-red-500' : ''}
                  />
                  {errors.emergencyContact?.relation && (
                    <p className="text-sm text-red-500 mt-1">{errors.emergencyContact.relation.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="emergencyPhone">Phone</Label>
                  <Input
                    id="emergencyPhone"
                    {...register('emergencyContact.phone')}
                    disabled={!isEditing}
                    className={errors.emergencyContact?.phone ? 'border-red-500' : ''}
                  />
                  {errors.emergencyContact?.phone && (
                    <p className="text-sm text-red-500 mt-1">{errors.emergencyContact.phone.message}</p>
                  )}
                </div>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
