"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Vote, User, Clock, CheckCircle, LogOut, Eye, Calendar, Users } from "lucide-react"
import Link from "next/link"
import CryptoJS from "crypto-js";


// Mock user data
const mockUser = {
  id: "user123",
  fullName: "John Doe",
  email: "john.doe@example.com",
  matricNumber: "CS/2021/001",
  votedElections: ["1"], // IDs of elections user has voted in
}

interface User {
  id: string;
  email: string;
  fullName: string;
  matricNumber: string;
  isAdmin: boolean;
  votedElections: string[];
  token: string;
}

// Mock elections data
const mockElections = [
  {
    id: "1",
    title: "Student Council Election 2024",
    description: "Annual election for student council representatives",
    status: "Active",
    startDate: "2024-01-15",
    endDate: "2024-01-30",
    totalVotes: 1250,
    totalVoters: 2000,
    userHasVoted: true,
    candidates: [
      { id: "1", name: "Alice Johnson", votes: 450 },
      { id: "2", name: "Bob Smith", votes: 380 },
      { id: "3", name: "Carol Davis", votes: 420 },
    ],
  },
  {
    id: "2",
    title: "Class Representative Election",
    description: "Election for class representative positions",
    status: "Active",
    startDate: "2024-01-20",
    endDate: "2024-02-05",
    totalVotes: 89,
    totalVoters: 150,
    userHasVoted: false,
    candidates: [
      { id: "4", name: "David Wilson", votes: 45 },
      { id: "5", name: "Emma Brown", votes: 44 },
    ],
  },
  {
    id: "3",
    title: "Sports Committee Election",
    description: "Election for sports committee members",
    status: "Completed",
    startDate: "2024-01-01",
    endDate: "2024-01-15",
    totalVotes: 320,
    totalVoters: 400,
    userHasVoted: false,
    candidates: [
      { id: "6", name: "Frank Miller", votes: 180 },
      { id: "7", name: "Grace Lee", votes: 140 },
    ],
  },
]

export default function UserDashboard() {
  // const [user] = useState(mockUser)
  const [elections] = useState(mockElections)
  const [userData, setUserData] = useState<User | any>(null)

  const activeElections = elections.filter((e) => e.status === "Active")
  const completedElections = elections.filter((e) => e.status === "Completed")
  const userVotedCount = elections.filter((e) => e.userHasVoted).length;

  function getUserDataFromLocalStorage() {
    const user = localStorage.getItem("userData")
    if (user) {
      return JSON.parse(user) as User;
    }
    return null;
  }



  const decryptData = (encryptedValue: string): string => {
  try {
    const bytes = CryptoJS.AES.decrypt(
      encryptedValue,
      process.env.NEXT_PUBLIC_ENCRYPTION_KEY as string
    );
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch (error) {
    console.error("Decryption error:", error);
    return "Error decrypting data";
  }
  };

const decryptSelectedFields = (
  obj: User,
  keys: string[],
  decryptFn: (encryptedValue: string) => string
): User => {
  const newObj = { ...obj };

  keys.forEach((key) => {
    // @ts-expect-error — because we’re dynamically accessing keys
    if (newObj[key] && typeof newObj[key] === "string") {
      try {
        // @ts-expect-error
        newObj[key] = decryptFn(newObj[key]);
      } catch (error) {
        console.error(`Failed to decrypt key "${key}":`, error);
      }
    }
  });

  return newObj;
};


  useEffect(() => {
    const currentUser = getUserDataFromLocalStorage()
    if (currentUser) {
      try {
        // @ts-expect-error
        const decryptedData = decryptSelectedFields(currentUser?.user, ['fullName', 'email', 'matricNumber'], decryptData);
        
        console.log(decryptedData)
        setUserData({...currentUser, user: decryptedData })
      } catch {}
    } 
  }, []);

  useEffect(() => {
    if (userData) {
      console.log("User data loaded:", userData)
    }
  }, [userData])


  const handleLogout = () => {
    // Handle logout logic
    window.location.href = "/"
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Vote className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-primary">Voter Dashboard</h1>
                <p className="text-sm text-muted-foreground">Welcome, {userData?.user?.fullName}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/user/verify">
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  Verify Vote
                </Button>
              </Link>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* User Info Card */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Voter Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Full Name</p>
                <p className="font-medium">{userData?.user?.fullName}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{userData?.user?.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Matric Number</p>
                <p className="font-medium">{userData?.user?.matricNumber}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Elections</CardTitle>
              <Vote className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{activeElections.length}</div>
              <p className="text-xs text-muted-foreground">Available to vote</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Your Votes</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{userVotedCount}</div>
              <p className="text-xs text-muted-foreground">Elections participated</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Votes</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">
                {activeElections.filter((e) => !e.userHasVoted).length}
              </div>
              <p className="text-xs text-muted-foreground">Awaiting your vote</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Elections</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{elections.length}</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>
        </div>

        {/* Active Elections */}
        <div className="space-y-6">

          <div>
            <h2 className="text-2xl font-bold mb-4">Active Elections</h2>
            {activeElections.length === 0 ? (
              <Card>
                <CardContent className="text-center py-8">
                  <Vote className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No active elections at the moment.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6">
                {activeElections.map((election) => {
                  const turnoutPercentage = (election.totalVotes / election.totalVoters) * 100
                  return (
                    <Card key={election.id}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="flex items-center gap-2">
                              {election.title}
                              {election.userHasVoted ? (
                                <Badge variant="secondary" className="bg-green-100 text-green-800">
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Voted
                                </Badge>
                              ) : (
                                <Badge variant="default">
                                  <Clock className="h-3 w-3 mr-1" />
                                  Pending
                                </Badge>
                              )}
                            </CardTitle>
                            <CardDescription className="mt-2">{election.description}</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {/* Election Stats */}
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                              <p className="text-sm text-muted-foreground">Candidates</p>
                              <p className="text-lg font-semibold">{election.candidates.length}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Total Votes</p>
                              <p className="text-lg font-semibold">{election.totalVotes}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Turnout</p>
                              <p className="text-lg font-semibold">{turnoutPercentage.toFixed(1)}%</p>
                            </div>
                          </div>

                          {/* Progress Bar */}
                          <div>
                            <div className="flex justify-between text-sm mb-2">
                              <span>Participation Progress</span>
                              <span>
                                {election.totalVotes} / {election.totalVoters}
                              </span>
                            </div>
                            <Progress value={turnoutPercentage} className="h-2" />
                          </div>

                          {/* Election Dates */}
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>Start: {election.startDate}</span>
                            <span>•</span>
                            <span>End: {election.endDate}</span>
                          </div>

                          {/* Action Button */}
                          <div className="flex justify-end">
                            {election.userHasVoted ? (
                              <Link href={`/user/elections/${election.id}/results`}>
                                <Button variant="outline">
                                  <Eye className="h-4 w-4 mr-2" />
                                  View Results
                                </Button>
                              </Link>
                            ) : (
                              <Link href={`/user/elections/${election.id}/vote`}>
                                <Button>
                                  <Vote className="h-4 w-4 mr-2" />
                                  Cast Your Vote
                                </Button>
                              </Link>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            )}
          </div>

          {/* Completed Elections */}
          {completedElections.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Completed Elections</h2>
              <div className="grid gap-4">
                {completedElections.map((election) => (
                  <Card key={election.id} className="opacity-75">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            {election.title}
                            <Badge variant="secondary">Completed</Badge>
                          </CardTitle>
                          <CardDescription>{election.description}</CardDescription>
                        </div>
                        <Link href={`/user/elections/${election.id}/results`}>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View Results
                          </Button>
                        </Link>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-6 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {election.totalVotes} votes
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          Ended {election.endDate}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
