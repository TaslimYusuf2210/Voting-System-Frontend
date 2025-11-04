"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, Plus, Search, User, Trash2, Eye } from "lucide-react"
import Link from "next/link"

// Mock candidates data
const mockCandidates = [
  {
    id: "1",
    fullName: "Alice Johnson",
    motto: "Leading with integrity and innovation",
    election: "Student Council Election 2024",
    electionId: "1",
    votes: 450,
    image: "/professional-woman-portrait.png",
    status: "Active",
  },
  {
    id: "2",
    fullName: "Bob Smith",
    motto: "Unity through diversity, progress through collaboration",
    election: "Student Council Election 2024",
    electionId: "1",
    votes: 380,
    image: "/professional-man-portrait.png",
    status: "Active",
  },
  {
    id: "3",
    fullName: "Carol Davis",
    motto: "Empowering students, building tomorrow",
    election: "Student Council Election 2024",
    electionId: "1",
    votes: 420,
    image: "/professional-woman-portrait.png",
    status: "Active",
  },
  {
    id: "4",
    fullName: "David Wilson",
    motto: "Your voice, our future",
    election: "Class Representative Election",
    electionId: "2",
    votes: 0,
    image: "/professional-man-portrait.png",
    status: "Pending",
  },
]

const mockElections = [
  { id: "1", title: "Student Council Election 2024" },
  { id: "2", title: "Class Representative Election" },
  { id: "3", title: "Sports Committee Election" },
]

export default function CandidatesPage() {
  const [candidates] = useState(mockCandidates)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedElection, setSelectedElection] = useState("all")
  const [deleteMessage, setDeleteMessage] = useState("")

  const filteredCandidates = candidates.filter((candidate) => {
    const matchesSearch =
      candidate.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.motto.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesElection = selectedElection === "all" || candidate.electionId === selectedElection
    return matchesSearch && matchesElection
  })

  const handleDeleteCandidate = async (candidateId: string, candidateName: string) => {
    if (window.confirm(`Are you sure you want to remove ${candidateName} from the election?`)) {
      try {
        // Simulate API call to delete candidate
        await new Promise((resolve) => setTimeout(resolve, 1000))
        setDeleteMessage(`${candidateName} has been removed successfully.`)
        setTimeout(() => setDeleteMessage(""), 3000)
      } catch (error) {
        setDeleteMessage("Failed to remove candidate. Please try again.")
      }
    }
  }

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
                <h1 className="text-2xl font-bold text-primary">Candidate Management</h1>
                <p className="text-sm text-muted-foreground">Manage candidates across all elections</p>
              </div>
            </div>
            <Link href="/admin/candidates/create">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Candidate
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {deleteMessage && (
          <Alert className="mb-6">
            <AlertDescription>{deleteMessage}</AlertDescription>
          </Alert>
        )}

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Filter Candidates</CardTitle>
            <CardDescription>Search and filter candidates by election</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search candidates..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="md:w-64">
                <Select value={selectedElection} onValueChange={setSelectedElection}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by election" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Elections</SelectItem>
                    {mockElections.map((election) => (
                      <SelectItem key={election.id} value={election.id}>
                        {election.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Candidates</CardTitle>
              <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{candidates.length}</div>
              <p className="text-xs text-muted-foreground">Across all elections</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Candidates</CardTitle>
              <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">
                {candidates.filter((c) => c.status === "Active").length}
              </div>
              <p className="text-xs text-muted-foreground">Currently running</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Votes</CardTitle>
              <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{candidates.reduce((sum, c) => sum + c.votes, 0)}</div>
              <p className="text-xs text-muted-foreground">Votes received</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Elections</CardTitle>
              <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{mockElections.length}</div>
              <p className="text-xs text-muted-foreground">With candidates</p>
            </CardContent>
          </Card>
        </div>

        {/* Candidates List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Candidates ({filteredCandidates.length})</h2>
          </div>

          {filteredCandidates.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8">
                <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No candidates found matching your criteria.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {filteredCandidates.map((candidate) => (
                <Card key={candidate.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-6">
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
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold">{candidate.fullName}</h3>
                            <p className="text-sm text-muted-foreground italic mb-2">"{candidate.motto}"</p>
                            <div className="flex items-center gap-4 text-sm">
                              <span className="text-muted-foreground">Election:</span>
                              <span className="font-medium">{candidate.election}</span>
                              <Badge variant={candidate.status === "Active" ? "default" : "secondary"}>
                                {candidate.status}
                              </Badge>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-primary">{candidate.votes}</div>
                            <p className="text-xs text-muted-foreground">votes</p>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2">
                        <Link href={`/admin/elections/${candidate.electionId}`}>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View Election
                          </Button>
                        </Link>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteCandidate(candidate.id, candidate.fullName)}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
