import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { mockWorkshops } from '../lib/mockData';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Calendar, Clock, Users, MapPin, Award, ArrowLeft, FileText, Video, Link as LinkIcon } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner';

export function WorkshopDetail() {
  const { id } = useParams();
  const workshop = mockWorkshops.find(w => w.id === id);
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  if (!workshop) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl mb-4">Workshop not found</h1>
        <Link to="/workshops">
          <Button>Back to Workshops</Button>
        </Link>
      </div>
    );
  }

  const handleRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Registration successful! Check your email for confirmation.');
    setIsRegistrationOpen(false);
    setFormData({ name: '', email: '', phone: '' });
  };

  const isFullyBooked = workshop.enrolledCount >= workshop.maxParticipants;
  const availableSeats = workshop.maxParticipants - workshop.enrolledCount;

  const getMaterialIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="h-4 w-4" />;
      case 'link': return <LinkIcon className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/workshops" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6">
        <ArrowLeft className="h-4 w-4" />
        Back to Workshops
      </Link>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="relative h-80 rounded-lg overflow-hidden mb-6">
            <ImageWithFallback
              src={workshop.image}
              alt={workshop.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex items-center gap-3 mb-4">
            <Badge variant="outline">{workshop.category}</Badge>
            <Badge variant="secondary">{workshop.level}</Badge>
            <Badge 
              variant={workshop.status === 'upcoming' ? 'default' : 
                       workshop.status === 'ongoing' ? 'secondary' : 'outline'}
            >
              {workshop.status}
            </Badge>
          </div>

          <h1 className="text-4xl mb-4">
            {workshop.title}
          </h1>

          <div className="flex items-center gap-4 text-gray-600 mb-6">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              <span>By {workshop.instructor}</span>
            </div>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>About This Workshop</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                {workshop.description}
              </p>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>What You'll Learn</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <Award className="h-5 w-5 text-green-600 mt-0.5" />
                  <span>Master fundamental concepts and advanced techniques</span>
                </li>
                <li className="flex items-start gap-2">
                  <Award className="h-5 w-5 text-green-600 mt-0.5" />
                  <span>Gain hands-on experience through practical exercises</span>
                </li>
                <li className="flex items-start gap-2">
                  <Award className="h-5 w-5 text-green-600 mt-0.5" />
                  <span>Learn industry best practices from expert instructors</span>
                </li>
                <li className="flex items-start gap-2">
                  <Award className="h-5 w-5 text-green-600 mt-0.5" />
                  <span>Build real-world projects you can add to your portfolio</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {workshop.materials && workshop.materials.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Training Materials</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {workshop.materials.map(material => (
                    <div key={material.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        {getMaterialIcon(material.type)}
                        <div>
                          <p className="font-medium">{material.name}</p>
                          <p className="text-sm text-gray-600">
                            Uploaded {new Date(material.uploadedAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div>
          <Card className="sticky top-24">
            <CardContent className="p-6">
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3 text-gray-700">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Date</p>
                    <p>
                      {new Date(workshop.date).toLocaleDateString('en-US', { 
                        month: 'long', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-gray-700">
                  <Clock className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Time & Duration</p>
                    <p>{workshop.time} • {workshop.duration}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-gray-700">
                  <MapPin className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p>Online (Zoom)</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-gray-700">
                  <Users className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Enrollment</p>
                    <p>{workshop.enrolledCount} / {workshop.maxParticipants} participants</p>
                  </div>
                </div>
              </div>

              {availableSeats > 0 && availableSeats <= 10 && (
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 mb-4">
                  <p className="text-sm text-orange-800">
                    Only {availableSeats} {availableSeats === 1 ? 'seat' : 'seats'} remaining!
                  </p>
                </div>
              )}

              {workshop.status === 'upcoming' && (
                <Button 
                  className="w-full" 
                  size="lg"
                  disabled={isFullyBooked}
                  onClick={() => setIsRegistrationOpen(true)}
                >
                  {isFullyBooked ? 'Fully Booked' : 'Register Now'}
                </Button>
              )}

              {workshop.status === 'completed' && (
                <div className="text-center text-gray-600 py-3">
                  This workshop has ended
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Registration Dialog */}
      <Dialog open={isRegistrationOpen} onOpenChange={setIsRegistrationOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Register for {workshop.title}</DialogTitle>
            <DialogDescription>
              Fill in your details to complete your registration
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleRegistration}>
            <div className="space-y-4 py-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  required
                />
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsRegistrationOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                Complete Registration
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
