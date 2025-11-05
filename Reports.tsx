import { Download, TrendingUp, Users, Award, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockCandidates, mockKPIs } from '@/lib/mockData';
import { Badge } from '@/components/ui/badge';

export default function Reports() {
  const rankedCandidates = [...mockCandidates]
    .sort((a, b) => b.matchScore - a.matchScore)
    .filter(c => c.stage !== 'rejected');

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>
          <p className="mt-1 text-muted-foreground">
            Comprehensive insights into your recruitment process
          </p>
        </div>
        <Button>
          <Download className="mr-2 h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-6 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-4">
              <div className="rounded-lg bg-accent/10 p-3">
                <Users className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Candidates</p>
                <p className="text-2xl font-bold text-foreground">{mockKPIs.totalApplicants}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-4">
              <div className="rounded-lg bg-primary/10 p-3">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Match Score</p>
                <p className="text-2xl font-bold text-foreground">{mockKPIs.avgMatchScore}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-4">
              <div className="rounded-lg bg-warning/10 p-3">
                <Award className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Offers Made</p>
                <p className="text-2xl font-bold text-foreground">{mockKPIs.offers}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-4">
              <div className="rounded-lg bg-accent/10 p-3">
                <TrendingUp className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Success Rate</p>
                <p className="text-2xl font-bold text-foreground">
                  {Math.round((mockKPIs.offers / mockKPIs.totalApplicants) * 100)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Candidate Rankings */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Candidate Rankings</CardTitle>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export List
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 px-4 py-3 bg-secondary/50 rounded-lg text-sm font-medium text-muted-foreground">
              <div className="col-span-1">Rank</div>
              <div className="col-span-3">Candidate</div>
              <div className="col-span-3">Role</div>
              <div className="col-span-2">Match Score</div>
              <div className="col-span-2">Stage</div>
              <div className="col-span-1">Actions</div>
            </div>

            {/* Table Rows */}
            {rankedCandidates.map((candidate, index) => (
              <div
                key={candidate.id}
                className="grid grid-cols-12 gap-4 px-4 py-4 rounded-lg border border-border hover:bg-secondary/30 transition-colors items-center"
              >
                <div className="col-span-1">
                  <span className="text-2xl font-bold text-accent">#{index + 1}</span>
                </div>
                <div className="col-span-3">
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-medium text-primary">
                        {candidate.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{candidate.name}</p>
                      <p className="text-xs text-muted-foreground">{candidate.email}</p>
                    </div>
                  </div>
                </div>
                <div className="col-span-3">
                  <p className="text-sm text-foreground">{candidate.role}</p>
                  <p className="text-xs text-muted-foreground">{candidate.experience} years exp</p>
                </div>
                <div className="col-span-2">
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent rounded-full"
                        style={{ width: `${candidate.matchScore}%` }}
                      />
                    </div>
                    <span className="text-lg font-bold text-accent">{candidate.matchScore}%</span>
                  </div>
                </div>
                <div className="col-span-2">
                  <Badge
                    variant="outline"
                    className={
                      candidate.stage === 'offered'
                        ? 'bg-accent text-accent-foreground'
                        : candidate.stage === 'panel-interview'
                        ? 'bg-warning/20 text-warning'
                        : candidate.stage === 'ai-interview'
                        ? 'bg-accent/20 text-accent'
                        : 'bg-primary/20 text-primary'
                    }
                  >
                    {candidate.stage.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                  </Badge>
                </div>
                <div className="col-span-1">
                  <Button variant="ghost" size="sm">
                    View
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Export Options */}
      <Card>
        <CardHeader>
          <CardTitle>Export Options</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button variant="outline" className="w-full justify-start">
            <Download className="mr-2 h-4 w-4" />
            Download Detailed Report (PDF)
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Download className="mr-2 h-4 w-4" />
            Export Candidate Data (Excel)
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Download className="mr-2 h-4 w-4" />
            Export Analytics (CSV)
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
