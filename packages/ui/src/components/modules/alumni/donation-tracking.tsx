'use client'

import React, { useState } from 'react'
import { DollarSign, Heart, TrendingUp, Calendar, Users, Target, Gift, Award } from 'lucide-react'
import { Button } from '../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Progress } from '../../ui/progress'
import { cn } from '../../../lib/utils'

interface Donation {
  id: string
  donorId: string
  donorName: string
  amount: number
  currency: string
  purpose: string
  campaign?: string
  donationDate: Date
  paymentMethod: string
  isAnonymous: boolean
  message?: string
  status: 'completed' | 'pending' | 'failed'
}

interface Campaign {
  id: string
  name: string
  description: string
  targetAmount: number
  raisedAmount: number
  startDate: Date
  endDate: Date
  status: 'active' | 'completed' | 'paused'
  donorCount: number
  category: string
}

interface DonationTrackingProps {
  donations?: Donation[]
  campaigns?: Campaign[]
  onCreateCampaign?: (campaign: Omit<Campaign, 'id' | 'raisedAmount' | 'donorCount'>) => void
  onMakeDonation?: (donation: Omit<Donation, 'id' | 'donationDate' | 'status'>) => void
  className?: string
}

export function DonationTracking({ 
  donations = [],
  campaigns = [],
  onCreateCampaign,
  onMakeDonation,
  className 
}: DonationTrackingProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'campaigns' | 'donations'>('overview')
  const [filterPeriod, setFilterPeriod] = useState('all')

  // Mock data
  const mockDonations: Donation[] = [
    {
      id: '1',
      donorId: 'ALU001',
      donorName: 'Rahul Sharma',
      amount: 50000,
      currency: 'INR',
      purpose: 'Scholarship Fund',
      campaign: 'Education for All',
      donationDate: new Date('2024-10-15'),
      paymentMethod: 'UPI',
      isAnonymous: false,
      message: 'Happy to support education initiatives',
      status: 'completed'
    },
    {
      id: '2',
      donorId: 'ALU002',
      donorName: 'Anonymous',
      amount: 100000,
      currency: 'INR',
      purpose: 'Infrastructure Development',
      donationDate: new Date('2024-10-10'),
      paymentMethod: 'Bank Transfer',
      isAnonymous: true,
      status: 'completed'
    }
  ]

  const mockCampaigns: Campaign[] = [
    {
      id: '1',
      name: 'Education for All',
      description: 'Supporting underprivileged students with scholarships and educational resources',
      targetAmount: 1000000,
      raisedAmount: 650000,
      startDate: new Date('2024-09-01'),
      endDate: new Date('2024-12-31'),
      status: 'active',
      donorCount: 45,
      category: 'Education'
    },
    {
      id: '2',
      name: 'Campus Infrastructure',
      description: 'Modernizing campus facilities and building new laboratories',
      targetAmount: 5000000,
      raisedAmount: 2100000,
      startDate: new Date('2024-08-01'),
      endDate: new Date('2025-03-31'),
      status: 'active',
      donorCount: 78,
      category: 'Infrastructure'
    }
  ]

  const donationData = donations.length > 0 ? donations : mockDonations
  const campaignData = campaigns.length > 0 ? campaigns : mockCampaigns

  const statistics = {
    totalRaised: donationData.reduce((acc, d) => acc + d.amount, 0),
    totalDonors: new Set(donationData.map(d => d.donorId)).size,
    activeCampaigns: campaignData.filter(c => c.status === 'active').length,
    avgDonation: donationData.length > 0 ? donationData.reduce((acc, d) => acc + d.amount, 0) / donationData.length : 0
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">Donation Tracking</h2>
          <p className="text-gray-600">Manage fundraising campaigns and track donations</p>
        </div>
        <Button>
          <Gift className="h-4 w-4 mr-2" />
          Make Donation
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Total Raised</p>
                <p className="text-2xl font-medium">₹{statistics.totalRaised.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Total Donors</p>
                <p className="text-2xl font-medium text-blue-600">{statistics.totalDonors}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Active Campaigns</p>
                <p className="text-2xl font-medium text-purple-600">{statistics.activeCampaigns}</p>
              </div>
              <Target className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Avg Donation</p>
                <p className="text-2xl font-medium">₹{statistics.avgDonation.toLocaleString()}</p>
              </div>
              <Heart className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Navigation */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-2">
            <Button 
              variant={activeTab === 'overview' ? 'default' : 'outline'}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </Button>
            <Button 
              variant={activeTab === 'campaigns' ? 'default' : 'outline'}
              onClick={() => setActiveTab('campaigns')}
            >
              Campaigns
            </Button>
            <Button 
              variant={activeTab === 'donations' ? 'default' : 'outline'}
              onClick={() => setActiveTab('donations')}
            >
              Recent Donations
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Top Campaigns</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {campaignData.slice(0, 3).map((campaign) => (
                  <div key={campaign.id} className="space-y-2">
                    <div className="flex justify-between">
                      <h4 className="font-normal">{campaign.name}</h4>
                      <span className="text-sm text-gray-600">
                        {((campaign.raisedAmount / campaign.targetAmount) * 100).toFixed(0)}%
                      </span>
                    </div>
                    <Progress value={(campaign.raisedAmount / campaign.targetAmount) * 100} />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>₹{campaign.raisedAmount.toLocaleString()} raised</span>
                      <span>₹{campaign.targetAmount.toLocaleString()} goal</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Donors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {donationData.slice(0, 5).map((donation) => (
                  <div key={donation.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-normal">{donation.donorName}</p>
                      <p className="text-sm text-gray-600">{donation.purpose}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-normal">₹{donation.amount.toLocaleString()}</p>
                      <p className="text-sm text-gray-600">{donation.donationDate.toLocaleDateString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Campaigns Tab */}
      {activeTab === 'campaigns' && (
        <div className="space-y-4">
          {campaignData.map((campaign) => (
            <Card key={campaign.id}>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-lg">{campaign.name}</h3>
                      <p className="text-gray-600 mt-1">{campaign.description}</p>
                      <Badge className="mt-2">{campaign.category}</Badge>
                    </div>
                    <Badge className={campaign.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                      {campaign.status}
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-normal">Progress</span>
                      <span className="text-sm text-gray-600">
                        {((campaign.raisedAmount / campaign.targetAmount) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <Progress value={(campaign.raisedAmount / campaign.targetAmount) * 100} className="h-3" />
                    <div className="flex justify-between text-sm">
                      <span>₹{campaign.raisedAmount.toLocaleString()} raised</span>
                      <span>₹{campaign.targetAmount.toLocaleString()} goal</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Donors</p>
                      <p className="font-normal">{campaign.donorCount}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Start Date</p>
                      <p className="font-normal">{campaign.startDate.toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">End Date</p>
                      <p className="font-normal">{campaign.endDate.toLocaleDateString()}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm">
                      <Gift className="h-3 w-3 mr-1" />
                      Donate Now
                    </Button>
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Donations Tab */}
      {activeTab === 'donations' && (
        <div className="space-y-4">
          {donationData.map((donation) => (
            <Card key={donation.id}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-semibold">{donation.donorName}</h4>
                      <Badge className="bg-green-100 text-green-800">
                        {donation.status}
                      </Badge>
                    </div>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>Purpose: {donation.purpose}</p>
                      {donation.campaign && <p>Campaign: {donation.campaign}</p>}
                      <p>Payment: {donation.paymentMethod}</p>
                      <p>Date: {donation.donationDate.toLocaleDateString()}</p>
                      {donation.message && <p>Message: "{donation.message}"</p>}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-medium text-green-600">
                      ₹{donation.amount.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-600">{donation.currency}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
