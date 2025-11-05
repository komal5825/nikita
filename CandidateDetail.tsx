import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Calendar,
  Download,
  FileText,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StageBadge } from "@/components/StageBadge";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  currentCompany: string;
  experience: number;
  matchScore: number;
  stage: string;
  role: string;
  skills: string[];
  summary: string;
  resumeUrl?: string;
  timeline: {
    id: string;
    title: string;
    description: string;
    timestamp: string;
    status: string;
  }[];
}

export default function CandidateDetail() {
  const { id } = useParams<{ id: string }>();
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCandidate = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/candidates/${id}`);
        setCandidate(res.data);
      } catch (err) {
        console.error("Error fetching candidate:", err);
        setError("Failed to load candidate details.");
      } finally {
        setLoading(false);
      }
    };

    fetchCandidate();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-lg text-muted-foreground">Loading candidate details...</p>
      </div>
    );
  }

  if (error || !candidate) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground">
            Candidate not found
          </h2>
          <Link to="/candidates">
            <Button variant="outline" className="mt-4">
              Back to Candidates
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/candidates">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              {candidate.name}
            </h1>
            <p className="mt-1 text-muted-foreground">{candidate.role}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Mail className="mr-2 h-4 w-4" />
            Email
          </Button>
          <Button variant="outline">
            <Calendar className="mr-2 h-4 w-4" />
            Schedule
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left column - Profile */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col items-center space-y-4">
                <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-3xl font-medium text-primary">
                    {candidate.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-foreground">
                    {candidate.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{candidate.role}</p>
                </div>
                <StageBadge stage={candidate.stage} />
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-foreground">{candidate.email}</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-foreground">{candidate.phone}</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-foreground">{candidate.location}</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                  <span className="text-foreground">{candidate.currentCompany}</span>
                </div>
              </div>

              <Separator />

              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-foreground">
                    Match Score
                  </span>
                  <span className="text-2xl font-bold text-accent">
                    {candidate.matchScore}%
                  </span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent rounded-full transition-all"
                    style={{ width: `${candidate.matchScore}%` }}
                  />
                </div>
              </div>

              <div>
                <span className="text-sm font-medium text-foreground block mb-2">
                  Experience
                </span>
                <p className="text-2xl font-semibold text-foreground">
                  {candidate.experience} years
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {candidate.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Middle column - Resume & Summary */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {candidate.summary}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Resume</CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  candidate.resumeUrl && window.open(candidate.resumeUrl, "_blank")
                }
              >
                <FileText className="mr-2 h-4 w-4" />
                View Full
              </Button>
            </CardHeader>
            <CardContent>
              <div className="aspect-[8.5/11] bg-secondary/30 rounded-lg flex items-center justify-center">
                <div className="text-center space-y-2">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto" />
                  <p className="text-sm text-muted-foreground">Resume Preview</p>
                  {candidate.resumeUrl && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(candidate.resumeUrl, "_blank")}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download PDF
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right column - Timeline */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Activity Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {candidate.timeline.map((event, index) => (
                  <div key={event.id} className="relative">
                    {index !== candidate.timeline.length - 1 && (
                      <div className="absolute left-2 top-6 h-full w-0.5 bg-border" />
                    )}
                    <div className="flex items-start space-x-4">
                      <div
                        className={`mt-1 h-4 w-4 rounded-full border-2 ${
                          event.status === "completed"
                            ? "bg-accent border-accent"
                            : event.status === "scheduled"
                            ? "bg-warning border-warning"
                            : "bg-secondary border-border"
                        }`}
                      />
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium text-foreground">
                          {event.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {event.description}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(event.timestamp).toLocaleString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                            hour: "numeric",
                            minute: "2-digit",
                          })}
                        </p>
                        {event.status === "scheduled" && (
                          <Badge variant="outline" className="bg-warning/20 text-warning mt-1">
                            Scheduled
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {(candidate.stage === "ai-interview" ||
            candidate.stage === "panel-interview") && (
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Interview Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link to="/transcripts">
                  <Button variant="outline" className="w-full">
                    <FileText className="mr-2 h-4 w-4" />
                    View Transcript
                  </Button>
                </Link>
                <Button variant="outline" className="w-full">
                  <Star className="mr-2 h-4 w-4" />
                  Override Score
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
