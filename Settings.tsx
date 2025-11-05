import { Settings as SettingsIcon, Key, Users, Bell, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';

export default function Settings() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="mt-1 text-muted-foreground">
          Configure your recruitment automation system
        </p>
      </div>

      {/* Integration Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2">
            <Key className="h-5 w-5 text-accent" />
            <CardTitle>Integrations</CardTitle>
          </div>
          <CardDescription>
            Connect external services and configure API keys
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="teams-key">Microsoft Teams API Key</Label>
            <Input
              id="teams-key"
              type="password"
              placeholder="Enter your Microsoft Graph API key"
            />
            <p className="text-sm text-muted-foreground">
              Required for scheduling interviews and creating meeting links
            </p>
          </div>
          <Separator />
          <div className="space-y-2">
            <Label htmlFor="ai-model">AI Model Configuration</Label>
            <Input
              id="ai-model"
              placeholder="Default: gpt-5"
              defaultValue="gpt-5"
            />
            <p className="text-sm text-muted-foreground">
              Choose the AI model for interview analysis
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Job Description Templates */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2">
            <FileText className="h-5 w-5 text-accent" />
            <CardTitle>Job Description Templates</CardTitle>
          </div>
          <CardDescription>
            Create and manage templates for different roles
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              Senior Frontend Developer Template
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Backend Engineer Template
            </Button>
            <Button variant="outline" className="w-full justify-start">
              DevOps Engineer Template
            </Button>
            <Button className="w-full">
              Add New Template
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Scoring Thresholds */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2">
            <SettingsIcon className="h-5 w-5 text-accent" />
            <CardTitle>Scoring Thresholds</CardTitle>
          </div>
          <CardDescription>
            Configure minimum scores for automatic progression
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="shortlist-threshold">Auto-Shortlist Threshold</Label>
            <Input
              id="shortlist-threshold"
              type="number"
              defaultValue="75"
              min="0"
              max="100"
            />
            <p className="text-sm text-muted-foreground">
              Candidates scoring above this will be automatically shortlisted
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="interview-threshold">AI Interview Pass Threshold</Label>
            <Input
              id="interview-threshold"
              type="number"
              defaultValue="70"
              min="0"
              max="100"
            />
            <p className="text-sm text-muted-foreground">
              Minimum score to advance to panel interview
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2">
            <Bell className="h-5 w-5 text-accent" />
            <CardTitle>Notifications</CardTitle>
          </div>
          <CardDescription>
            Configure notification preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>New Applications</Label>
              <p className="text-sm text-muted-foreground">
                Notify when new candidates apply
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Interview Reminders</Label>
              <p className="text-sm text-muted-foreground">
                Send reminders 1 hour before interviews
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>AI Analysis Complete</Label>
              <p className="text-sm text-muted-foreground">
                Notify when AI interview analysis is ready
              </p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* User Management */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-accent" />
            <CardTitle>User Management</CardTitle>
          </div>
          <CardDescription>
            Manage team members and permissions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg border border-border">
              <div>
                <p className="font-medium text-foreground">Admin Users</p>
                <p className="text-sm text-muted-foreground">Full system access</p>
              </div>
              <Button variant="outline" size="sm">
                Manage
              </Button>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg border border-border">
              <div>
                <p className="font-medium text-foreground">Recruiters</p>
                <p className="text-sm text-muted-foreground">Can review and schedule</p>
              </div>
              <Button variant="outline" size="sm">
                Manage
              </Button>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg border border-border">
              <div>
                <p className="font-medium text-foreground">Hiring Managers</p>
                <p className="text-sm text-muted-foreground">View-only access</p>
              </div>
              <Button variant="outline" size="sm">
                Manage
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button size="lg">
          Save Settings
        </Button>
      </div>
    </div>
  );
}
