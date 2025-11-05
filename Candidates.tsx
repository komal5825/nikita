import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Download, Mail, Calendar, ChevronDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { StageBadge } from '@/components/StageBadge';
import { mockCandidates, Candidate } from '@/lib/mockData';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Checkbox } from '@/components/ui/checkbox';

export default function Candidates() {
  const [searchQuery, setSearchQuery] = useState('');
  const [stageFilter, setStageFilter] = useState<string>('all');
  const [selectedCandidates, setSelectedCandidates] = useState<string[]>([]);

  const filteredCandidates = mockCandidates.filter((candidate) => {
    const matchesSearch =
      candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStage = stageFilter === 'all' || candidate.stage === stageFilter;

    return matchesSearch && matchesStage;
  });

  const toggleCandidate = (id: string) => {
    setSelectedCandidates(prev =>
      prev.includes(id) ? prev.filter(cid => cid !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    setSelectedCandidates(
      selectedCandidates.length === filteredCandidates.length
        ? []
        : filteredCandidates.map(c => c.id)
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Candidates</h1>
          <p className="mt-1 text-muted-foreground">
            Manage and review all candidates in your pipeline
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col space-y-4 md:flex-row md:items-center md:space-x-4 md:space-y-0">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by name, email, skills..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={stageFilter} onValueChange={setStageFilter}>
            <SelectTrigger className="w-full md:w-48">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Filter by stage" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Stages</SelectItem>
              <SelectItem value="applied">Applied</SelectItem>
              <SelectItem value="shortlisted">Shortlisted</SelectItem>
              <SelectItem value="ai-interview">AI Interview</SelectItem>
              <SelectItem value="panel-interview">Panel Interview</SelectItem>
              <SelectItem value="offered">Offered</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
          {selectedCandidates.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Actions ({selectedCandidates.length})
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem>
                  <Mail className="mr-2 h-4 w-4" />
                  Send Email
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule Interview
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Download className="mr-2 h-4 w-4" />
                  Export Selected
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </Card>

      {/* Results */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Checkbox
            checked={selectedCandidates.length === filteredCandidates.length && filteredCandidates.length > 0}
            onCheckedChange={toggleAll}
          />
          <span>
            Showing {filteredCandidates.length} of {mockCandidates.length} candidates
          </span>
        </div>

        <div className="grid gap-4">
          {filteredCandidates.map((candidate) => (
            <Card
              key={candidate.id}
              className="p-6 hover:bg-secondary/30 transition-colors"
            >
              <div className="flex items-start space-x-4">
                <Checkbox
                  checked={selectedCandidates.includes(candidate.id)}
                  onCheckedChange={() => toggleCandidate(candidate.id)}
                />
                <div className="flex-1 grid gap-4 md:grid-cols-12 md:items-center">
                  <div className="md:col-span-4">
                    <Link
                      to={`/candidates/${candidate.id}`}
                      className="group flex items-center space-x-3"
                    >
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-medium text-primary">
                          {candidate.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-foreground group-hover:text-accent transition-colors">
                          {candidate.name}
                        </p>
                        <p className="text-sm text-muted-foreground">{candidate.email}</p>
                      </div>
                    </Link>
                  </div>
                  <div className="md:col-span-3">
                    <p className="text-sm font-medium text-foreground">{candidate.role}</p>
                    <p className="text-sm text-muted-foreground">{candidate.location}</p>
                  </div>
                  <div className="md:col-span-2 flex items-center space-x-2">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-accent">{candidate.matchScore}</p>
                      <p className="text-xs text-muted-foreground">Match Score</p>
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <StageBadge stage={candidate.stage} />
                    {candidate.nextInterview && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Next: {new Date(candidate.nextInterview).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                  <div className="md:col-span-1 flex justify-end">
                    <Link to={`/candidates/${candidate.id}`}>
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 ml-12">
                {candidate.skills.slice(0, 5).map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                  >
                    {skill}
                  </span>
                ))}
                {candidate.skills.length > 5 && (
                  <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                    +{candidate.skills.length - 5} more
                  </span>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
