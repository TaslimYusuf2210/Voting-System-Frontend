"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { ArrowLeft, Trophy, Calendar } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

// Mock election results data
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
    {
      id: "1",
      fullName: "Alice Johnson",
      motto: "Leading with integrity and innovation",
      image: "/professional-woman-portrait.png",
      votes: 450,
      percentage: 36,
    },
    {
      id: "2",
      fullName: "Bob Smith",
      motto: "Unity through diversity, progress through collaboration",
      image: "/professional-man-portrait.png",
      votes: 380,
      percentage: 30.4,
    },
    {
      id: "3",
      fullName: "Carol Davis",
      motto: "Empowering students, building tomorrow",
      image: "/professional-woman-portrait.png",
      votes: 420,
      percentage: 33.6,
    },
  ],
}

const COLORS = ["#164e63", "#6366f1", "#ea580c"]

export default function ElectionResultsPage() {
  const params = useParams()
  const [election] = useState(mockElection)

  const sortedCandidates = [...election.candidates].sort((a, b) => b.votes - a.votes)
  const turnoutPercentage = (election.totalVotes / election.totalVoters) * 100

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/user/dashboard" className="flex items-center gap-2 text-primary hover:text-primary/80">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-primary">Election Results</h1>
              <p className="text-sm text-muted-foreground">{election.title}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Election Info */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  {election.title}
                  <Badge variant={election.status === "Active" ? "default" : "secondary"}>{election.status}</Badge>
                </CardTitle>
                <CardDescription className="mt-2">{election.description}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{election.totalVotes}</div>
                <p className="text-sm text-muted-foreground">Total Votes</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{election.totalVoters}</div>
                <p className="text-sm text-muted-foreground">Eligible Voters</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{turnoutPercentage.toFixed(1)}%</div>
                <p className="text-sm text-muted-foreground">Turnout Rate</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{election.candidates.length}</div>
                <p className="text-sm text-muted-foreground">Candidates</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Bar Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Vote Distribution</CardTitle>
              <CardDescription>Vote counts by candidate</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={sortedCandidates}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="fullName" />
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
              <CardDescription>Percentage breakdown</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={sortedCandidates}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ fullName, percentage }) => `${fullName.split(" ")[0]} ${percentage}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="votes"
                  >
                    {sortedCandidates.map((entry, index) => (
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
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5" />
              Final Rankings
            </CardTitle>
            <CardDescription>{election.status === "Active" ? "Current standings" : "Final results"}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {sortedCandidates.map((candidate, index) => (
                <div key={candidate.id} className="flex items-center gap-6 p-4 bg-muted/50 rounded-lg">
                  {/* Ranking */}
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    {index === 0 && election.status === "Completed" ? <Trophy className="h-6 w-6" /> : `#${index + 1}`}
                  </div>

                  {/* Candidate Photo */}
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-muted flex-shrink-0">
                    <img
                      src={candidate.image || "/placeholder.svg"}
                      alt={candidate.fullName}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Candidate Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold">{candidate.fullName}</h3>
                    <p className="text-sm text-muted-foreground italic mb-2">"{candidate.motto}"</p>
                    <div className="flex items-center gap-4">
                      <Progress value={candidate.percentage} className="flex-1 max-w-xs" />
                      <span className="text-sm font-medium">{candidate.percentage}%</span>
                    </div>
                  </div>

                  {/* Vote Count */}
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">{candidate.votes}</div>
                    <p className="text-xs text-muted-foreground">votes</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Election Timeline */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Election Timeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <span>Started: {election.startDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-muted-foreground rounded-full"></div>
                <span>
                  {election.status === "Active" ? "Ends" : "Ended"}: {election.endDate}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
