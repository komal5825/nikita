import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  FileText, Download, ArrowLeft, Plus, Mail, Phone, MapPin, CheckCircle2,
  Expand, MoreHorizontal, Calendar, Star
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from '@/components/ui/select';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader,
  AlertDialogTitle, AlertDialogTrigger
} from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';

// ----------------------------------------------------------------------
// BACKEND DATA CONNECTION
// ----------------------------------------------------------------------
const API_BASE_URL = "http://localhost:8000"; // FastAPI backend URL

interface Candidate {
  id: string;
  name: string;
  role: string;
  email: string;
  contact: string;
  location: string;
  company: string;
  matchScore: number;
  experience: string;
  skills: string[];
  summary: string;
  activityTimeline?: any[];
}

interface KanbanStage { id: string; name: string; candidateIds: string[]; color?: string; }
interface PipelineTab { id: string; name: string; stages: KanbanStage[]; }

const initialPipelineData: PipelineTab[] = [
  {
    id: 'screening',
    name: 'Screening',
    stages: [
      { id: 'list', name: 'List of Candidates', candidateIds: [], color: 'bg-yellow-200' },
      { id: 'email-sent', name: 'Email Sent', candidateIds: [], color: 'bg-blue-200' },
      { id: 'scheduled', name: 'Scheduled', candidateIds: [], color: 'bg-purple-200' },
      { id: 'interviewed', name: 'Interviewed', candidateIds: [], color: 'bg-yellow-200' },
      { id: 'selected', name: 'Selected', candidateIds: [], color: 'bg-green-200' },
    ],
  },
  { id: 'l1-evaluation', name: 'L1 Evaluation', stages: [{ id: 'l1-list', name: 'List of Candidates', candidateIds: [], color: 'bg-yellow-200' }] },
  { id: 'l2-evaluation', name: 'L2 Evaluation', stages: [{ id: 'l2-list', name: 'List of Candidates', candidateIds: [], color: 'bg-yellow-200' }] },
  { id: 'hr-round', name: 'HR Round', stages: [{ id: 'hr-list', name: 'List of Candidates', candidateIds: [], color: 'bg-yellow-200' }] },
  { id: 'onboarding', name: 'Onboarding', stages: [{ id: 'onboarding-list', name: 'Candidates to Onboard', candidateIds: [], color: 'bg-blue-200' }] },
];

export default function Recruitment() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [viewingCandidateId, setViewingCandidateId] = useState<string | null>(null);
  const [viewingTranscriptId, setViewingTranscriptId] = useState<string | null>(null);
  const [activeTabId, setActiveTabId] = useState<string>('screening');
  const [selectedRole, setSelectedRole] = useState<string>('All Roles');
  const [boardData, setBoardData] = useState<PipelineTab[]>(initialPipelineData);
  const [editingStageId, setEditingStageId] = useState<string | null>(null);

  // ----------------------------------------------------------------------
  // FETCH CANDIDATES FROM BACKEND
  // ----------------------------------------------------------------------
  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE_URL}/candidates`);
        const data = response.data;
        setCandidates(data);

        // Automatically place them in "Screening > List of Candidates"
        setBoardData(prev =>
          prev.map(tab =>
            tab.id === 'screening'
              ? {
                  ...tab,
                  stages: tab.stages.map(stage =>
                    stage.id === 'list'
                      ? { ...stage, candidateIds: data.map((c: Candidate) => c.id) }
                      : stage
                  ),
                }
              : tab
          )
        );
      } catch (err) {
        console.error(err);
        setError('Failed to load candidates.');
      } finally {
        setLoading(false);
      }
    };
    fetchCandidates();
  }, []);

  const currentCandidate = candidates.find(c => c.id === viewingCandidateId);
  const allRoles = ['All Roles', ...Array.from(new Set(candidates.map(c => c.role)))];

  const handleAddColumn = () => {
    setBoardData(prevData =>
      prevData.map(tab =>
        tab.id === activeTabId
          ? { ...tab, stages: [...tab.stages, { id: `new-stage-${Date.now()}`, name: 'New Column', candidateIds: [], color: 'bg-gray-200' }] }
          : tab
      )
    );
  };

  const handleDeleteColumn = (stageIdToDelete: string) => {
    setBoardData(prevData =>
      prevData.map(tab =>
        tab.id === activeTabId
          ? { ...tab, stages: tab.stages.filter(s => s.id !== stageIdToDelete) }
          : tab
      )
    );
  };

  const handleUpdateStageName = (stageId: string, newName: string) => {
    setBoardData(prevData =>
      prevData.map(tab =>
        tab.id === activeTabId
          ? { ...tab, stages: tab.stages.map(s => (s.id === stageId ? { ...s, name: newName } : s)) }
          : tab
      )
    );
    setEditingStageId(null);
  };

  // ----------------------------------------------------------------------
  // RENDER SECTIONS (NO UI CHANGES)
  // ----------------------------------------------------------------------

  if (loading) return <div className="text-center text-muted-foreground">Loading candidates...</div>;
  if (error) return <div className="text-center text-red-500">{error}</div>;

  if (viewingCandidateId && currentCandidate) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setViewingCandidateId(null)}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-foreground">{currentCandidate.name}</h1>
              <p className="text-muted-foreground">{currentCandidate.role}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline"><Mail className="mr-2 h-4 w-4" /> Email</Button>
            <Button variant="outline"><Calendar className="mr-2 h-4 w-4" /> Schedule</Button>
            <Button><Download className="mr-2 h-4 w-4" /> Export</Button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-1">
            <Card>
              <CardHeader><CardTitle>Profile</CardTitle></CardHeader>
              <CardContent className="pt-2 flex flex-col items-center text-center">
                <Avatar className="h-24 w-24 mb-4">
                  <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${currentCandidate.name}`} />
                  <AvatarFallback>{currentCandidate.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <h3 className="text-2xl font-semibold">{currentCandidate.name}</h3>
                <p className="text-muted-foreground">{currentCandidate.role}</p>
                <Badge variant="outline" className="mt-2">Panel Interview</Badge>
                <Separator className="my-6" />
                <div className="mt-4 space-y-3 text-sm text-left w-full">
                  <div className="flex items-center"><Mail className="mr-3 h-4 w-4 text-muted-foreground" /> {currentCandidate.email}</div>
                  <div className="flex items-center"><Phone className="mr-3 h-4 w-4 text-muted-foreground" /> {currentCandidate.contact}</div>
                  <div className="flex items-center"><MapPin className="mr-3 h-4 w-4 text-muted-foreground" /> {currentCandidate.location}</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // -------------------- MAIN PIPELINE VIEW --------------------
  return (
    <div className="space-y-4 animate-fade-in h-full flex flex-col">
      <div>
        <h1 className="text-3xl font-bold text-foreground">HR Recruitment Pipeline</h1>
        <p className="mt-1 text-muted-foreground">Track candidates through each stage of the hiring process.</p>
      </div>

      <div className="flex items-center border-b">
        {boardData.map(tab => (
          <Button
            key={tab.id}
            variant="ghost"
            onClick={() => setActiveTabId(tab.id)}
            className={`rounded-none font-semibold ${activeTabId === tab.id ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground'}`}
          >
            {tab.name}
          </Button>
        ))}
      </div>

      <div className='pt-2 flex items-center justify-between'>
        <Button variant="outline"><Plus className="mr-2 h-4 w-4" /> Import Candidates</Button>
        <div className="w-60">
          <Select value={selectedRole} onValueChange={setSelectedRole}>
            <SelectTrigger><SelectValue placeholder="Filter by role..." /></SelectTrigger>
            <SelectContent>
              {allRoles.map(role => <SelectItem key={role} value={role}>{role}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex-1 pt-4 pb-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6">
        {(boardData.find(tab => tab.id === activeTabId) ?? boardData[0]).stages.map(stage => {
          const filteredCandidates = stage.candidateIds
            .map(id => candidates.find(c => c.id === id))
            .filter((c): c is Candidate => !!c && (selectedRole === 'All Roles' || c.role === selectedRole));

          return (
            <div key={stage.id} className="min-w-64">
              <div className="h-full bg-secondary/40 rounded-lg flex flex-col">
                <div className={`p-3 rounded-t-lg flex justify-between items-center ${stage.color}`}>
                  {editingStageId === stage.id ? (
                    <Input
                      autoFocus
                      defaultValue={stage.name}
                      onBlur={(e) => handleUpdateStageName(stage.id, e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleUpdateStageName(stage.id, e.currentTarget.value);
                      }}
                      className="h-8 border-primary"
                    />
                  ) : (
                    <h3
                      className="font-semibold text-sm text-foreground cursor-pointer"
                      onClick={() => setEditingStageId(stage.id)}
                    >
                      {stage.name}
                    </h3>
                  )}
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary" className="bg-white/80 text-foreground">
                      {filteredCandidates.length}
                    </Badge>
                    <AlertDialog>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-6 w-6">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <AlertDialogTrigger asChild>
                            <DropdownMenuItem className="text-red-500">Delete</DropdownMenuItem>
                          </AlertDialogTrigger>
                        </DropdownMenuContent>
                      </DropdownMenu>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will permanently delete the "{stage.name}" column. This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDeleteColumn(stage.id)}
                            className="bg-red-600 hover:bg-red-700"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>

                <div className="p-3 space-y-3 flex-1 overflow-y-auto">
                  {filteredCandidates.length > 0 ? (
                    filteredCandidates.map(candidate => (
                      <Card
                        key={candidate.id}
                        onClick={() => setViewingCandidateId(candidate.id)}
                        className="p-3 shadow-sm hover:shadow-md transition-shadow bg-card cursor-pointer"
                      >
                        <div className="flex items-start justify-between">
                          <p className="font-semibold text-foreground text-sm">{candidate.name}</p>
                          <CheckCircle2 className="h-5 w-5 text-gray-300" />
                        </div>
                        <div className="space-y-1 mt-2 text-xs text-muted-foreground">
                          <p>{candidate.email}</p>
                          <p>Contact: {candidate.contact}</p>
                        </div>
                        <div className="flex justify-end mt-2">
                          <Expand className="h-4 w-4 text-gray-400 hover:text-primary" />
                        </div>
                      </Card>
                    ))
                  ) : (
                    <div className="flex items-center justify-center h-24 text-sm text-muted-foreground italic">
                      {stage.candidateIds.length > 0 ? 'No matches' : 'No candidates yet.'}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        <div className="min-w-64 flex items-start pt-2">
          <Button onClick={handleAddColumn} variant="outline" className="w-full bg-transparent border-dashed">
            <Plus className="mr-2 h-4 w-4" /> Add Column
          </Button>
        </div>
      </div>
    </div>
  );
}
