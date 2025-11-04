"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Search, CheckCircle, Shield, Users, Eye, Copy } from "lucide-react"
import Link from "next/link"

// Mock verification tokens data
const mockTokens = [
  { token: "VT-A7X9K2M4P", timestamp: "2024-01-16 10:30:15", election: "Student Council Election 2024" },
  { token: "VT-B8Y1L3N5Q", timestamp: "2024-01-16 11:45:22", election: "Student Council Election 2024" },
  { token: "VT-C9Z2M4O6R", timestamp: "2024-01-16 14:20:08", election: "Student Council Election 2024" },
  { token: "VT-D1A3N5P7S", timestamp: "2024-01-16 15:35:41", election: "Student Council Election 2024" },
  { token: "VT-E2B4O6Q8T", timestamp: "2024-01-16 16:12:33", election: "Student Council Election 2024" },
  { token: "VT-F3C5P7R9U", timestamp: "2024-01-17 09:18:27", election: "Class Representative Election" },
  { token: "VT-G4D6Q8S1V", timestamp: "2024-01-17 10:42:19", election: "Class Representative Election" },
  { token: "VT-H5E7R9T2W", timestamp: "2024-01-17 13:55:44", election: "Class Representative Election" },
]

// Mock elections for filtering
const mockElections = [
  { id: "1", title: "Student Council Election 2024", totalVotes: 1250 },
  { id: "2", title: "Class Representative Election", totalVotes: 89 },
]

export default function VerifyVotePage() {
  const [searchToken, setSearchToken] = useState("")
  const [verificationResult, setVerificationResult] = useState<{
    found: boolean
    token?: string
    timestamp?: string
    election?: string
  } | null>(null)
  const [selectedElection, setSelectedElection] = useState("all")
  const [loading, setLoading] = useState(false)

  const handleVerifyToken = async () => {
    if (!searchToken.trim()) {
      setVerificationResult({ found: false })
      return
    }

    setLoading(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const foundToken = mockTokens.find((t) => t.token.toLowerCase() === searchToken.toLowerCase())

      if (foundToken) {
        setVerificationResult({
          found: true,
          token: foundToken.token,
          timestamp: foundToken.timestamp,
          election: foundToken.election,
        })
      } else {
        setVerificationResult({ found: false })
      }
    } catch (error) {
      setVerificationResult({ found: false })
    } finally {
      setLoading(false)
    }
  }

  const filteredTokens = mockTokens.filter((token) => {
    if (selectedElection === "all") return true
    const election = mockElections.find((e) => e.title === token.election)
    return election?.id === selectedElection
  })

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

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
              <h1 className="text-2xl font-bold text-primary">Vote Verification</h1>
              <p className="text-sm text-muted-foreground">Verify your vote was counted securely</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="verify" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="verify">Verify Your Vote</TabsTrigger>
            <TabsTrigger value="browse">Browse All Tokens</TabsTrigger>
          </TabsList>

          {/* Verify Token Tab */}
          <TabsContent value="verify" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Token Verification
                </CardTitle>
                <CardDescription>Enter your verification token to confirm your vote was recorded</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="token">Verification Token</Label>
                    <div className="flex gap-2">
                      <Input
                        id="token"
                        placeholder="Enter your token (e.g., VT-A7X9K2M4P)"
                        value={searchToken}
                        onChange={(e) => setSearchToken(e.target.value)}
                        className="flex-1"
                      />
                      <Button onClick={handleVerifyToken} disabled={loading}>
                        {loading ? (
                          "Verifying..."
                        ) : (
                          <>
                            <Search className="h-4 w-4 mr-2" />
                            Verify
                          </>
                        )}
                      </Button>
                    </div>
                  </div>

                  {verificationResult && (
                    <div className="mt-6">
                      {verificationResult.found ? (
                        <Alert className="border-green-200 bg-green-50">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <AlertDescription>
                            <div className="space-y-2">
                              <p className="font-semibold text-green-800">✓ Vote Verified Successfully!</p>
                              <div className="text-sm text-green-700">
                                <p>
                                  <strong>Token:</strong> {verificationResult.token}
                                </p>
                                <p>
                                  <strong>Recorded:</strong> {verificationResult.timestamp}
                                </p>
                                <p>
                                  <strong>Election:</strong> {verificationResult.election}
                                </p>
                              </div>
                              <p className="text-sm text-green-600">
                                Your vote has been securely recorded and counted in the election results.
                              </p>
                            </div>
                          </AlertDescription>
                        </Alert>
                      ) : (
                        <Alert variant="destructive">
                          <AlertDescription>
                            <p className="font-semibold">Token Not Found</p>
                            <p className="text-sm mt-1">
                              The verification token you entered was not found in our records. Please check the token
                              and try again.
                            </p>
                          </AlertDescription>
                        </Alert>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* How It Works */}
            <Card>
              <CardHeader>
                <CardTitle>How Vote Verification Works</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold">Vote Casting</h4>
                      <p className="text-sm text-muted-foreground">
                        When you cast your vote, the system generates a unique verification token
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold">Token Generation</h4>
                      <p className="text-sm text-muted-foreground">
                        Your token is added to the public verification list while maintaining vote anonymity
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold">Verification</h4>
                      <p className="text-sm text-muted-foreground">
                        Use your token to verify your vote was counted without revealing your choice
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Browse Tokens Tab */}
          <TabsContent value="browse" className="space-y-6">
            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Verified Votes</CardTitle>
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">{mockTokens.length}</div>
                  <p className="text-xs text-muted-foreground">Across all elections</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Elections</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">{mockElections.length}</div>
                  <p className="text-xs text-muted-foreground">With verification tokens</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Transparency</CardTitle>
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">100%</div>
                  <p className="text-xs text-muted-foreground">Publicly verifiable</p>
                </CardContent>
              </Card>
            </div>

            {/* Filter */}
            <Card>
              <CardHeader>
                <CardTitle>Filter by Election</CardTitle>
                <CardDescription>View verification tokens for specific elections</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Button
                    variant={selectedElection === "all" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedElection("all")}
                  >
                    All Elections ({mockTokens.length})
                  </Button>
                  {mockElections.map((election) => {
                    const count = mockTokens.filter((t) => t.election === election.title).length
                    return (
                      <Button
                        key={election.id}
                        variant={selectedElection === election.id ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedElection(election.id)}
                      >
                        {election.title.split(" ")[0]} ({count})
                      </Button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Tokens List */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Verification Tokens ({filteredTokens.length})
                </CardTitle>
                <CardDescription>Public list of all verification tokens - your vote remains anonymous</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filteredTokens.map((tokenData, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="font-mono text-sm bg-background px-3 py-1 rounded border">
                          {tokenData.token}
                        </div>
                        <div className="text-sm text-muted-foreground">{tokenData.timestamp}</div>
                        <Badge variant="outline" className="text-xs">
                          {tokenData.election}
                        </Badge>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => copyToClipboard(tokenData.token)}>
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>

                {filteredTokens.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    No verification tokens found for the selected election.
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Transparency Notice */}
            <Alert>
              <Shield className="h-4 w-4" />
              <AlertDescription>
                <strong>Transparency & Privacy:</strong> This public list allows anyone to verify that votes were
                counted while maintaining voter anonymity. Tokens are generated randomly and cannot be linked to
                specific vote choices or voter identities.
              </AlertDescription>
            </Alert>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
