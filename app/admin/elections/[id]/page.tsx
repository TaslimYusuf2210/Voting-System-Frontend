"use client"

import { Label } from "@/components/ui/label"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { ArrowLeft, Play, Square, Users, Vote, Eye, Settings, Download } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

// Mock election data
const mockElection = {
  id: "1",
  title: "Student Council Election 2024",
  description: "Annual election for student council representatives",
  status: "Active",
  startDate: "2024-01-15",
  endDate: "2024-01-30",
  totalVotes: 1250,
  totalVoters: 2000,
  candidates: [
    { id: "1", name: "Alice Johnson", votes: 450, percentage: 36 },
    { id: "2", name: "Bob Smith", votes: 380, percentage: 30.4 },
    { id: "3", name: "Carol Davis", votes: 420, percentage: 33.6 },
  ],
  voters: [
    { id: "1", name: "John Doe", email: "john@example.com", votedAt: "2024-01-16 10:30" },
    { id: "2", name: "Jane Smith", email: "jane@example.com", votedAt: "2024-01-16 11:45" },
    { id: "3", name: "Mike Wilson", email: "mike@example.com", votedAt: "2024-01-16 14:20" },
  ],
}

const COLORS = ["#164e63", "#6366f1", "#ea580c"]

export default function ElectionDetailsPage() {
  const params = useParams()
  const [election] = useState(mockElection)
  const [loading, setLoading] = useState(false)
  const [actionMessage, setActionMessage] = useState("")

  const handleEndElection = async () => {
    setLoading(true)
    try {
      // Simulate API call to end election
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setActionMessage("Election ended successfully!")
    } catch (error) {
      setActionMessage("Failed to end election. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleStartElection = async () => {
    setLoading(true)
    try {
      // Simulate API call to start election
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setActionMessage("Election started successfully!")
    } catch (error) {
      setActionMessage("Failed to start election. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const turnoutPercentage = (election.totalVotes / election.totalVoters) * 100

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/admin/dashboard" className="flex items-center gap-2 text-primary hover:text-primary/80">
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-primary">{election.title}</h1>
                <p className="text-sm text-muted-foreground">Election Management</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={election.status === "Active" ? "default" : "secondary"}>{election.status}</Badge>
              {election.status === "Active" ? (
                <Button variant="destructive" onClick={handleEndElection} disabled={loading}>
                  <Square className="h-4 w-4 mr-2" />
                  {loading ? "Ending..." : "End Election"}
                </Button>
              ) : (
                <Button onClick={handleStartElection} disabled={loading}>
                  <Play className="h-4 w-4 mr-2" />
                  {loading ? "Starting..." : "Start Election"}
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {actionMessage && (
          <Alert className="mb-6">
            <AlertDescription>{actionMessage}</AlertDescription>
          </Alert>
        )}

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Votes</CardTitle>
              <Vote className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{election.totalVotes}</div>
              <p className="text-xs text-muted-foreground">Votes cast</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Eligible Voters</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{election.totalVoters}</div>
              <p className="text-xs text-muted-foreground">Registered voters</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Turnout</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{turnoutPercentage.toFixed(1)}%</div>
              <Progress value={turnoutPercentage} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Candidates</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{election.candidates.length}</div>
              <p className="text-xs text-muted-foreground">Running for office</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="results" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="results">Live Results</TabsTrigger>
            <TabsTrigger value="candidates">Candidates</TabsTrigger>
            <TabsTrigger value="voters">Voters</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* Results Tab */}
          <TabsContent value="results" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Bar Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Vote Distribution</CardTitle>
                  <CardDescription>Current vote counts by candidate</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={election.candidates}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="votes" fill="#164e63" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Pie Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Vote Percentage</CardTitle>
                  <CardDescription>Percentage breakdown of votes</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={election.candidates}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percentage }) => `${name} ${percentage}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="votes"
                      >
                        {election.candidates.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Candidate Rankings */}
            <Card>
              <CardHeader>
                <CardTitle>Current Rankings</CardTitle>
                <CardDescription>Live candidate standings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {election.candidates
                    .sort((a, b) => b.votes - a.votes)
                    .map((candidate, index) => (
                      <div key={candidate.id} className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                        <div className="text-2xl font-bold text-primary">#{index + 1}</div>
                        <div className="flex-1">
                          <h3 className="font-semibold">{candidate.name}</h3>
                          <div className="flex items-center gap-4 mt-1">
                            <span className="text-sm text-muted-foreground">{candidate.votes} votes</span>
                            <Progress value={candidate.percentage} className="flex-1 max-w-xs" />
                            <span className="text-sm font-medium">{candidate.percentage}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Candidates Tab */}
          <TabsContent value="candidates" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Candidates</h2>
              <Link href={`/admin/candidates/create?election=${election.id}`}>
                <Button>Add Candidate</Button>
              </Link>
            </div>

            <div className="grid gap-4">
              {election.candidates.map((candidate) => (
                <Card key={candidate.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>{candidate.name}</CardTitle>
                        <CardDescription>
                          {candidate.votes} votes ({candidate.percentage}%)
                        </CardDescription>
                      </div>
                      <Button variant="outline" size="sm">
                        <Settings className="h-4 w-4 mr-2" />
                        Manage
                      </Button>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Voters Tab */}
          <TabsContent value="voters" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Voters</h2>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export List
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Recent Votes</CardTitle>
                <CardDescription>Latest voting activity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {election.voters.map((voter) => (
                    <div key={voter.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div>
                        <p className="font-medium">{voter.name}</p>
                        <p className="text-sm text-muted-foreground">{voter.email}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Voted at</p>
                        <p className="text-sm font-medium">{voter.votedAt}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Election Settings</CardTitle>
                <CardDescription>Manage election configuration</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium">Start Date</Label>
                      <p className="text-sm text-muted-foreground">{election.startDate}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">End Date</Label>
                      <p className="text-sm text-muted-foreground">{election.endDate}</p>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Description</Label>
                    <p className="text-sm text-muted-foreground">{election.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
