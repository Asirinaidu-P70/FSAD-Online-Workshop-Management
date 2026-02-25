import { useState } from 'react';
import { mockWorkshops, mockRegistrations, Workshop, Material } from '../lib/mockData';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Plus, Edit, Trash2, Upload, Users, Calendar, BookOpen, TrendingUp, Shield, Settings } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../lib/authContext';

export function AdminDashboard() {
  const { user } = useAuth();
  const [workshops, setWorkshops] = useState(mockWorkshops);
  const [registrations] = useState(mockRegistrations);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isMaterialDialogOpen, setIsMaterialDialogOpen] = useState(false);
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(null);
  const [newWorkshop, setNewWorkshop] = useState({
    title: '',
    description: '',
    instructor: '',
    date: '',
    time: '',
    duration: '',
    category: '',
    level: 'Beginner',
    maxParticipants: 30,
  });
  const [newMaterial, setNewMaterial] = useState({
    name: '',
    type: 'pdf' as 'pdf' | 'video' | 'document' | 'link',
  });

  const stats = {
    totalWorkshops: workshops.length,
    upcomingWorkshops: workshops.filter(w => w.status === 'upcoming').length,
    totalRegistrations: registrations.length,
    totalParticipants: workshops.reduce((sum, w) => sum + w.enrolledCount, 0),
  };

  const handleCreateWorkshop = (e: React.FormEvent) => {
    e.preventDefault();
    const workshop: Workshop = {
      id: Date.now().toString(),
      ...newWorkshop,
      enrolledCount: 0,
      status: 'upcoming',
      image: 'https://images.unsplash.com/photo-1540317580384-e5d43616b9aa?w=800',
      materials: [],
    };
    setWorkshops([...workshops, workshop]);
    setIsCreateDialogOpen(false);
    setNewWorkshop({
      title: '',
      description: '',
      instructor: '',
      date: '',
      time: '',
      duration: '',
      category: '',
      level: 'Beginner',
      maxParticipants: 30,
    });
    toast.success('Workshop created successfully!');
  };

  const handleDeleteWorkshop = (id: string) => {
    setWorkshops(workshops.filter(w => w.id !== id));
    toast.success('Workshop deleted successfully!');
  };

  const handleAddMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedWorkshop) return;

    const material: Material = {
      id: Date.now().toString(),
      ...newMaterial,
      url: '#',
      uploadedAt: new Date().toISOString(),
    };

    const updatedWorkshops = workshops.map(w => {
      if (w.id === selectedWorkshop.id) {
        return {
          ...w,
          materials: [...(w.materials || []), material],
        };
      }
      return w;
    });

    setWorkshops(updatedWorkshops);
    setIsMaterialDialogOpen(false);
    setNewMaterial({ name: '', type: 'pdf' });
    toast.success('Material uploaded successfully!');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Admin Header Banner */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg p-6 mb-8 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-lg flex items-center justify-center">
              <Shield className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-3xl mb-1">
                Admin Control Panel
              </h1>
              <p className="text-purple-100">
                Welcome back, {user?.name} • Full system access
              </p>
            </div>
          </div>
          <Button variant="secondary" size="sm" className="gap-2">
            <Settings className="h-4 w-4" />
            System Settings
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Workshops</p>
                <p className="text-3xl">{stats.totalWorkshops}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Upcoming</p>
                <p className="text-3xl">{stats.upcomingWorkshops}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Calendar className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Registrations</p>
                <p className="text-3xl">{stats.totalRegistrations}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Participants</p>
                <p className="text-3xl">{stats.totalParticipants}</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="workshops" className="space-y-6">
        <TabsList>
          <TabsTrigger value="workshops">Workshops</TabsTrigger>
          <TabsTrigger value="registrations">Registrations</TabsTrigger>
        </TabsList>

        <TabsContent value="workshops">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Workshop Management</CardTitle>
              <Button onClick={() => setIsCreateDialogOpen(true)} className="gap-2">
                <Plus className="h-4 w-4" />
                Create Workshop
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Instructor</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Enrolled</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {workshops.map(workshop => (
                    <TableRow key={workshop.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{workshop.title}</p>
                          <p className="text-sm text-gray-500">{workshop.category}</p>
                        </div>
                      </TableCell>
                      <TableCell>{workshop.instructor}</TableCell>
                      <TableCell>
                        {new Date(workshop.date).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </TableCell>
                      <TableCell>
                        {workshop.enrolledCount} / {workshop.maxParticipants}
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={workshop.status === 'upcoming' ? 'default' : 
                                   workshop.status === 'ongoing' ? 'secondary' : 'outline'}
                        >
                          {workshop.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setSelectedWorkshop(workshop);
                              setIsMaterialDialogOpen(true);
                            }}
                          >
                            <Upload className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setSelectedWorkshop(workshop);
                              setIsEditDialogOpen(true);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeleteWorkshop(workshop.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="registrations">
          <Card>
            <CardHeader>
              <CardTitle>Registration Management</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Participant</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Workshop</TableHead>
                    <TableHead>Registered</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {registrations.map(reg => {
                    const workshop = workshops.find(w => w.id === reg.workshopId);
                    return (
                      <TableRow key={reg.id}>
                        <TableCell>{reg.userName}</TableCell>
                        <TableCell>{reg.userEmail}</TableCell>
                        <TableCell>{workshop?.title}</TableCell>
                        <TableCell>
                          {new Date(reg.registeredAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </TableCell>
                        <TableCell>
                          <Badge variant={reg.status === 'confirmed' ? 'default' : 'secondary'}>
                            {reg.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Create Workshop Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Workshop</DialogTitle>
            <DialogDescription>
              Fill in the details to create a new workshop
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreateWorkshop}>
            <div className="space-y-4 py-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title">Workshop Title</Label>
                  <Input
                    id="title"
                    value={newWorkshop.title}
                    onChange={(e) => setNewWorkshop({...newWorkshop, title: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="instructor">Instructor</Label>
                  <Input
                    id="instructor"
                    value={newWorkshop.instructor}
                    onChange={(e) => setNewWorkshop({...newWorkshop, instructor: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newWorkshop.description}
                  onChange={(e) => setNewWorkshop({...newWorkshop, description: e.target.value})}
                  rows={3}
                  required
                />
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={newWorkshop.date}
                    onChange={(e) => setNewWorkshop({...newWorkshop, date: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="time">Time</Label>
                  <Input
                    id="time"
                    type="time"
                    value={newWorkshop.time}
                    onChange={(e) => setNewWorkshop({...newWorkshop, time: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="duration">Duration</Label>
                  <Input
                    id="duration"
                    placeholder="e.g., 3 hours"
                    value={newWorkshop.duration}
                    onChange={(e) => setNewWorkshop({...newWorkshop, duration: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Input
                    id="category"
                    value={newWorkshop.category}
                    onChange={(e) => setNewWorkshop({...newWorkshop, category: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="level">Level</Label>
                  <Select
                    value={newWorkshop.level}
                    onValueChange={(value) => setNewWorkshop({...newWorkshop, level: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Beginner">Beginner</SelectItem>
                      <SelectItem value="Intermediate">Intermediate</SelectItem>
                      <SelectItem value="Advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="maxParticipants">Max Participants</Label>
                  <Input
                    id="maxParticipants"
                    type="number"
                    value={newWorkshop.maxParticipants}
                    onChange={(e) => setNewWorkshop({...newWorkshop, maxParticipants: parseInt(e.target.value)})}
                    required
                  />
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                Create Workshop
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Upload Material Dialog */}
      <Dialog open={isMaterialDialogOpen} onOpenChange={setIsMaterialDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload Training Material</DialogTitle>
            <DialogDescription>
              Add materials for: {selectedWorkshop?.title}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleAddMaterial}>
            <div className="space-y-4 py-4">
              <div>
                <Label htmlFor="materialName">Material Name</Label>
                <Input
                  id="materialName"
                  value={newMaterial.name}
                  onChange={(e) => setNewMaterial({...newMaterial, name: e.target.value})}
                  placeholder="e.g., Course Slides"
                  required
                />
              </div>
              <div>
                <Label htmlFor="materialType">Type</Label>
                <Select
                  value={newMaterial.type}
                  onValueChange={(value: any) => setNewMaterial({...newMaterial, type: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF Document</SelectItem>
                    <SelectItem value="video">Video</SelectItem>
                    <SelectItem value="document">Document</SelectItem>
                    <SelectItem value="link">External Link</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="file">File</Label>
                <Input
                  id="file"
                  type="file"
                />
                <p className="text-sm text-gray-500 mt-1">
                  In a real application, this would upload the file to a server
                </p>
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsMaterialDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                Upload Material
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}