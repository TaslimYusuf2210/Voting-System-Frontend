"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Switch } from "@/components/ui/switch"
import { ArrowLeft, CalendarIcon, Upload, Shield, Save } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { Console } from "console"

export default function CreateElectionPage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    // startDate: undefined as Date | undefined,
    // endDate: undefined as Date | undefined,
    // autoEnd: true,
    // thumbnail: null as File | null,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 1000000) {
        setError("File size should be less than 1MB")
        return
      }
      setFormData((prev) => ({ ...prev, thumbnail: file }))
      setError("")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess(false)

    // Validation
    if (!formData.title.trim() || !formData.description.trim()) {
      setError("Please fill in all required fields")
      setLoading(false)
      return
    }

    try {
      // Simulate API call to create election
      console.log("code enters the catch block");
      
      const token = localStorage.getItem("adminAuthToken")
      console.log(token);
      
      if (!token) {
        setError("Unauthorized, please log in first")
        setLoading(false)
        return;
      }

      const payload = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      };

      const res = await fetch("http://localhost:5000/api/elections", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`, // ✅ attach admin token
      },
      body: JSON.stringify(payload),
      });

      const data = await res.json()

      if (!res.ok) {
        console.error("Add Election Error:", data);
        throw new Error(data.message || "Failed to create election");
      }

      console.log("Election created successfully:", data);
      
      setSuccess(true)
      // Reset form
      setFormData({
        title: "",
        description: "",
      })

      console.log("Election Created Successfully", data);
      
    } catch (err) {
      setError("Failed to create election. Please try again.")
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
              <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle className="text-green-600">Election Created Successfully!</CardTitle>
              <CardDescription>Your election has been created and is ready for candidate registration.</CardDescription>
            </CardHeader>
            <CardContent className="flex gap-4 justify-center">
              <Link href="/admin/dashboard">
                <Button>Return to Dashboard</Button>
              </Link>
              <Link href="/admin/elections/create">
                <Button variant="outline">Create Another</Button>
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
              <h1 className="text-2xl font-bold text-primary">Create New Election</h1>
              <p className="text-sm text-muted-foreground">Set up a new voting election</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Election Details
            </CardTitle>
            <CardDescription>Configure your election settings and information</CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <Alert variant="destructive" className="mb-6">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Election Title *</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Student Council Election 2024"
                    value={formData.title}
                    onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe the purpose and details of this election..."
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                    required
                  />
                </div>

                {/* <div className="space-y-2">
                  <Label htmlFor="thumbnail">Election Thumbnail *</Label>
                  <div className="flex items-center gap-4">
                    <Input id="thumbnail" type="file" accept="image/*" onChange={handleFileChange} className="flex-1" />
                    <Upload className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">Upload an image (max 1MB)</p>
                  {formData.thumbnail && (
                    <p className="text-sm text-green-600">File selected: {formData.thumbnail.name}</p>
                  )}
                </div> */}
              </div>

              {/* Date Settings */}
              {/* <div className="space-y-4">
                <h3 className="text-lg font-semibold">Schedule Settings</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Start Date (Optional)</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !formData.startDate && "text-muted-foreground",
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {formData.startDate ? format(formData.startDate, "PPP") : "Select start date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={formData.startDate}
                          onSelect={(date) => setFormData((prev) => ({ ...prev, startDate: date }))}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label>End Date (Optional)</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !formData.endDate && "text-muted-foreground",
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {formData.endDate ? format(formData.endDate, "PPP") : "Select end date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={formData.endDate}
                          onSelect={(date) => setFormData((prev) => ({ ...prev, endDate: date }))}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="autoEnd"
                    checked={formData.autoEnd}
                    onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, autoEnd: checked }))}
                  />
                  <Label htmlFor="autoEnd">Enable automatic election ending</Label>
                </div>
                <p className="text-sm text-muted-foreground">
                  When enabled, the election will automatically end at the specified end date
                </p>
              </div> */}

              {/* Submit Button */}
              <div className="flex gap-4 pt-4">
                <Link href="/admin/dashboard" className="flex-1">
                  <Button type="button" variant="outline" className="w-full bg-transparent">
                    Cancel
                  </Button>
                </Link>
                <Button type="submit" className="flex-1" disabled={loading}>
                  {loading ? (
                    "Creating..."
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Create Election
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
