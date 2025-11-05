import { Calendar as CalendarIcon, Clock, Users, Video, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockInterviews } from '@/lib/mockData';

export default function Scheduling() {
  const scheduledInterviews = mockInterviews.filter(i => i.status === 'scheduled');
  const completedInterviews = mockInterviews.filter(i => i.status === 'completed');

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Interview Scheduling</h1>
          <p className="mt-1 text-muted-foreground">
            Manage and schedule interviews with candidates
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Schedule Interview
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-4">
              <div className="rounded-lg bg-accent/10 p-3">
                <CalendarIcon className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Scheduled Today</p>
                <p className="text-2xl font-bold text-foreground">
                  {scheduledInterviews.filter(i => 
                    new Date(i.scheduledTime).toDateString() === new Date().toDateString()
                  ).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-4">
              <div className="rounded-lg bg-primary/10 p-3">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">This Week</p>
                <p className="text-2xl font-bold text-foreground">{scheduledInterviews.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-4">
              <div className="rounded-lg bg-warning/10 p-3">
                <Clock className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold text-foreground">{completedInterviews.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Scheduled Interviews */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Interviews</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {scheduledInterviews.map((interview) => (
              <div
                key={interview.id}
                className="flex items-center justify-between rounded-lg border border-border p-4 hover:bg-secondary/30 transition-colors"
              >
                <div className="flex items-center space-x-4 flex-1">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-medium text-primary">
                      {interview.candidateName.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{interview.candidateName}</p>
                    <p className="text-sm text-muted-foreground">{interview.role}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                        <CalendarIcon className="h-4 w-4" />
                        <span>
                          {new Date(interview.scheduledTime).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>
                          {new Date(interview.scheduledTime).toLocaleTimeString('en-US', {
                            hour: 'numeric',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{interview.duration} min</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge
                    variant="outline"
                    className={
                      interview.type === 'ai'
                        ? 'bg-accent/20 text-accent'
                        : interview.type === 'panel'
                        ? 'bg-warning/20 text-warning'
                        : 'bg-primary/20 text-primary'
                    }
                  >
                    {interview.type === 'ai' ? 'AI Interview' : interview.type === 'panel' ? 'Panel' : 'Technical'}
                  </Badge>
                  {interview.meetingLink && (
                    <Button variant="outline" size="sm">
                      <Video className="mr-2 h-4 w-4" />
                      Join
                    </Button>
                  )}
                  <Button variant="outline" size="sm">
                    Reschedule
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Calendar View Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle>Calendar View</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="aspect-[16/9] bg-secondary/30 rounded-lg flex items-center justify-center">
            <div className="text-center space-y-2">
              <CalendarIcon className="h-12 w-12 text-muted-foreground mx-auto" />
              <p className="text-sm text-muted-foreground">
                Calendar integration with Microsoft Teams
              </p>
              <Button variant="outline" size="sm">
                Configure Calendar
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
