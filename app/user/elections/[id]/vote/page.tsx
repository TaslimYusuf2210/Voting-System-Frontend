"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, Vote, CheckCircle, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"

// Mock election data
const mockElection = {
  id: "2",
  title: "Class Representative Election",
  description: "Election for class representative positions",
  status: "Active",
  candidates: [
    {
      id: "4",
      fullName: "David Wilson",
      motto: "Your voice, our future - building bridges for student success",
      image: "/professional-man-portrait.png",
      votes: 45,
    },
    {
      id: "5",
      fullName: "Emma Brown",
      motto: "Innovation through collaboration - empowering every student voice",
      image: "/professional-woman-portrait.png",
      votes: 44,
    },
  ],
}

export default function VotePage() {
  const params = useParams()
  const router = useRouter()
  const [election] = useState(mockElection)
  const [selectedCandidate, setSelectedCandidate] = useState("")
  const [step, setStep] = useState<"select" | "confirm" | "success">("select")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleVoteSubmit = async () => {
    if (!selectedCandidate) {
      setError("Please select a candidate before proceeding.")
      return
    }

    setStep("confirm")
  }

  const handleConfirmVote = async () => {
    setLoading(true)
    setError("")

    try {
      // Simulate API call to cast vote
      await new Promise((resolve) => setTimeout(resolve, 2000))

      setStep("success")
    } catch (err) {
      setError("Failed to cast vote. Please try again.")
      setStep("select")
    } finally {
      setLoading(false)
    }
  }

  const selectedCandidateData = election.candidates.find((c) => c.id === selectedCandidate)

  if (step === "success") {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <CardTitle className="text-2xl text-green-600">Vote Cast Successfully!</CardTitle>
              <CardDescription className="text-lg">
                Your vote has been recorded securely and anonymously.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-6">
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="font-semibold mb-2">Vote Verification Token</h3>
                <div className="bg-background p-4 rounded border font-mono text-lg">
                  VT-{Math.random().toString(36).substr(2, 9).toUpperCase()}
                </div>
                <p className="text-sm text-muted-foreground mt-2">Save this token to verify your vote was counted</p>
              </div>

              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Important:</strong> Your vote is anonymous and cannot be changed once submitted. Keep your
                  verification token safe to confirm your participation.
                </AlertDescription>
              </Alert>

              <div className="flex gap-4 justify-center">
                <Link href="/user/dashboard">
                  <Button>Return to Dashboard</Button>
                </Link>
                <Link href="/user/verify">
                  <Button variant="outline">Verify Your Vote</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (step === "confirm") {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/30">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => setStep("select")}
                className="flex items-center gap-2 text-primary hover:text-primary/80"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Selection
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-primary">Confirm Your Vote</h1>
                <p className="text-sm text-muted-foreground">{election.title}</p>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Vote className="h-5 w-5" />
                Confirm Your Selection
              </CardTitle>
              <CardDescription>
                Please review your choice carefully. Once confirmed, your vote cannot be changed.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {error && (
                <Alert variant="destructive" className="mb-6">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {selectedCandidateData && (
                <div className="space-y-6">
                  <div className="bg-muted/50 p-6 rounded-lg">
                    <h3 className="font-semibold mb-4">You are voting for:</h3>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full overflow-hidden bg-muted flex-shrink-0">
                        <img
                          src={selectedCandidateData.image || "/placeholder.svg"}
                          alt={selectedCandidateData.fullName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-bold">{selectedCandidateData.fullName}</h4>
                        <p className="text-muted-foreground italic">"{selectedCandidateData.motto}"</p>
                      </div>
                    </div>
                  </div>

                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Final Confirmation:</strong> By clicking "Cast Vote", you confirm that this is your final
                      choice. Your vote will be recorded anonymously and cannot be changed.
                    </AlertDescription>
                  </Alert>

                  <div className="flex gap-4">
                    <Button variant="outline" onClick={() => setStep("select")} className="flex-1">
                      Go Back
                    </Button>
                    <Button onClick={handleConfirmVote} disabled={loading} className="flex-1">
                      {loading ? "Casting Vote..." : "Cast Vote"}
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    )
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
              <h1 className="text-2xl font-bold text-primary">Cast Your Vote</h1>
              <p className="text-sm text-muted-foreground">{election.title}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Vote className="h-5 w-5" />
              Select Your Candidate
            </CardTitle>
            <CardDescription>{election.description}</CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <Alert variant="destructive" className="mb-6">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <RadioGroup value={selectedCandidate} onValueChange={setSelectedCandidate} className="space-y-4">
              {election.candidates.map((candidate) => (
                <div key={candidate.id} className="relative">
                  <Label
                    htmlFor={candidate.id}
                    className="flex items-center space-x-4 p-6 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                  >
                    <RadioGroupItem value={candidate.id} id={candidate.id} />
                    <div className="flex items-center gap-6 flex-1">
                      <div className="w-20 h-20 rounded-full overflow-hidden bg-muted flex-shrink-0">
                        <img
                          src={candidate.image || "/placeholder.svg"}
                          alt={candidate.fullName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2">{candidate.fullName}</h3>
                        <p className="text-muted-foreground italic">"{candidate.motto}"</p>
                      </div>
                    </div>
                  </Label>
                </div>
              ))}
            </RadioGroup>

            <div className="flex justify-end mt-8">
              <Button onClick={handleVoteSubmit} disabled={!selectedCandidate}>
                <Vote className="h-4 w-4 mr-2" />
                Proceed to Confirm
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
