"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, Upload, User, Save } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

// Mock elections data
const mockElections = [
  { id: "1", title: "Student Council Election 2024", status: "Active" },
  { id: "2", title: "Class Representative Election", status: "Pending" },
  { id: "3", title: "Sports Committee Election", status: "Active" },
]

interface Election {
  _id: string,
  title: string;
  description: string;
  candidates: string[];
  voters: string[];
  __v: number;
}

export default function CreateCandidatePage() {
  const searchParams = useSearchParams()
  const preselectedElection = searchParams.get("election")

  const [formData, setFormData] = useState({
    fullName: "",
    motto: "",
    currentElection: preselectedElection || "",
    // image: null as File | null,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [elections, setElections] = useState([])

  useEffect(() => {
  const fetchElections = async () => {
    try {
      const token = localStorage.getItem("adminAuthToken")
      if (!token) throw new Error("Unauthorized. No token found");
      const res = await fetch("http://localhost:5000/api/elections", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      console.log(data)

      if (!res.ok) throw new Error(data.message || "Failed to fetch elections");
      setElections(data);
    } catch (err: any) {
      console.error("Error fetching elections:", err.message);
      setError("Could not load elections. Please try again.");
    }
  };

  fetchElections();
  }, []);

  console.log(elections)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    // Validation
    if (!formData.fullName || !formData.motto || !formData.currentElection) {
      setError("Please fill in all required fields")
      setLoading(false)
      return
    }

    try {
      const token = localStorage.getItem("adminAuthToken")
      console.log(token)
      if (!token) {
      setError("You are not authorized to perform this action.");
      setLoading(false);
      return;
      }

      console.log("Submitting candidate:", formData);

      const res = await fetch("http://localhost:5000/api/candidates", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        fullName: formData.fullName,
        motto: formData.motto,
        currentElection: formData.currentElection,
      }),
      });

      const data = await res.json();

    // ✅ Handle response
      if (!res.ok) {
        console.error("Add Candidate Error:", data);
        throw new Error(data.message || "Failed to add candidate");
      }

      setSuccess(true)
      // Reset form
      setFormData({
        fullName: "",
        motto: "",
        currentElection: preselectedElection || "",
        // image: null,
      })
    } catch (err) {
      setError("Failed to add candidate. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <User className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle className="text-green-600">Candidate Added Successfully!</CardTitle>
              <CardDescription>The candidate has been added to the election and is ready for voting.</CardDescription>
            </CardHeader>
            <CardContent className="flex gap-4 justify-center">
              <Link href="/admin/dashboard">
                <Button>Return to Dashboard</Button>
              </Link>
              <Link href="/admin/candidates/create">
                <Button variant="outline">Add Another</Button>
              </Link>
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
            <Link href="/admin/dashboard" className="flex items-center gap-2 text-primary hover:text-primary/80">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-primary">Add New Candidate</h1>
              <p className="text-sm text-muted-foreground">Register a candidate for an election</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Candidate Information
            </CardTitle>
            <CardDescription>Enter the candidate's details and select the election</CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <Alert variant="destructive" className="mb-6">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Election Selection */}
              <div className="space-y-2">
                <Label htmlFor="election">Select Election *</Label>
                <Select
                  value={formData.currentElection}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, currentElection: value }))}
                  // onValueChange={(value)=>console.log(value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choose an election" />
                  </SelectTrigger>
                  <SelectContent>
                    {elections.length >= 1 ? (elections
                      .map((election:Election) => (
                        <SelectItem key={election._id} value={election._id}>
                          {election.title}
                        </SelectItem>
                      ))) : []}
                  </SelectContent>
                </Select>
              </div>

              {/* Candidate Details */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    placeholder="Enter candidate's full name"
                    value={formData.fullName}
                    onChange={(e) => setFormData((prev) => ({ ...prev, fullName: e.target.value }))}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="motto">Campaign Motto *</Label>
                  <Textarea
                    id="motto"
                    placeholder="Enter the candidate's campaign motto or slogan..."
                    rows={3}
                    value={formData.motto}
                    onChange={(e) => setFormData((prev) => ({ ...prev, motto: e.target.value }))}
                    required
                  />
                </div>

                {/* <div className="space-y-2">
                  <Label htmlFor="image">Candidate Photo *</Label>
                  <div className="flex items-center gap-4">
                    <Input id="image" type="file" accept="image/*" onChange={handleFileChange} className="flex-1" />
                    <Upload className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">Upload a professional photo (max 1MB)</p>
                  {formData.image && <p className="text-sm text-green-600">File selected: {formData.image.name}</p>}
                </div> */}
              </div>

              {/* Preview Section */}
              {formData.fullName && formData.motto && (
                <div className="space-y-2">
                  <Label>Preview</Label>
                  <Card className="p-4 bg-muted/50">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                        <User className="h-8 w-8 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{formData.fullName}</h3>
                        <p className="text-sm text-muted-foreground italic">"{formData.motto}"</p>
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              {/* Submit Button */}
              <div className="flex gap-4 pt-4">
                <Link href="/admin/dashboard" className="flex-1">
                  <Button type="button" variant="outline" className="w-full bg-transparent">
                    Cancel
                  </Button>
                </Link>
                <Button type="submit" className="flex-1" disabled={loading}>
                  {loading ? (
                    "Adding Candidate..."
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Add Candidate
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
