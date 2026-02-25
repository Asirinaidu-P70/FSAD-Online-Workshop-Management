import { useState } from 'react';
import { Link } from 'react-router';
import { mockWorkshops, mockRegistrations } from '../lib/mockData';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Calendar, Clock, MapPin, FileText, Video, Link as LinkIcon, Download, ExternalLink, User } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useAuth } from '../lib/authContext';

export function UserDashboard() {
  const { user } = useAuth();
  // Simulate current user
  const currentUserId = 'u1';
  const userRegistrations = mockRegistrations.filter(reg => reg.userId === currentUserId);
  const registeredWorkshops = mockWorkshops.filter(workshop => 
    userRegistrations.some(reg => reg.workshopId === workshop.id)
  );

  const upcomingWorkshops = registeredWorkshops.filter(w => w.status === 'upcoming');
  const completedWorkshops = registeredWorkshops.filter(w => w.status === 'completed');

  const getMaterialIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="h-4 w-4" />;
      case 'link': return <LinkIcon className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* User Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-lg p-6 mb-8 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
              <User className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-3xl mb-1">
                Welcome, {user?.name}!
              </h1>
              <p className="text-blue-100">
                Continue your learning journey • {registeredWorkshops.length} workshops enrolled
              </p>
            </div>
          </div>
          <Link to="/workshops">
            <Button variant="secondary" size="sm">
              Browse More Workshops
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Enrolled Workshops</p>
              <p className="text-4xl mb-1">{registeredWorkshops.length}</p>
              <p className="text-sm text-gray-500">Total registrations</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Upcoming Sessions</p>
              <p className="text-4xl mb-1">{upcomingWorkshops.length}</p>
              <p className="text-sm text-gray-500">Scheduled for you</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Completed</p>
              <p className="text-4xl mb-1">{completedWorkshops.length}</p>
              <p className="text-sm text-gray-500">Workshops finished</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="upcoming" className="space-y-6">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming Workshops</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="materials">My Materials</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming">
          {upcomingWorkshops.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-6">
              {upcomingWorkshops.map(workshop => (
                <Card key={workshop.id} className="overflow-hidden">
                  <div className="relative h-48">
                    <ImageWithFallback
                      src={workshop.image}
                      alt={workshop.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge>{workshop.status}</Badge>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="outline">{workshop.category}</Badge>
                      <Badge variant="secondary">{workshop.level}</Badge>
                    </div>

                    <h3 className="text-xl mb-2">
                      {workshop.title}
                    </h3>

                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {workshop.description}
                    </p>

                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        {new Date(workshop.date).toLocaleDateString('en-US', { 
                          month: 'long', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        {workshop.time} • {workshop.duration}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        Online (Zoom)
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Instructor</span>
                        <span className="text-sm">{workshop.instructor}</span>
                      </div>
                      <Link to={`/workshops/${workshop.id}`}>
                        <Button className="w-full" variant="outline">
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl mb-2">No Upcoming Workshops</h3>
                <p className="text-gray-600 mb-6">
                  You haven't registered for any upcoming workshops yet.
                </p>
                <Link to="/workshops">
                  <Button>Browse Workshops</Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="completed">
          {completedWorkshops.length > 0 ? (
            <div className="space-y-4">
              {completedWorkshops.map(workshop => (
                <Card key={workshop.id}>
                  <CardContent className="p-6">
                    <div className="flex gap-6">
                      <div className="w-48 h-32 rounded-lg overflow-hidden flex-shrink-0">
                        <ImageWithFallback
                          src={workshop.image}
                          alt={workshop.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-xl mb-2">
                              {workshop.title}
                            </h3>
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline">{workshop.category}</Badge>
                              <Badge variant="secondary">{workshop.level}</Badge>
                              <Badge>Completed</Badge>
                            </div>
                          </div>
                        </div>

                        <p className="text-gray-600 text-sm mb-3">
                          Completed on {new Date(workshop.date).toLocaleDateString('en-US', { 
                            month: 'long', 
                            day: 'numeric', 
                            year: 'numeric' 
                          })}
                        </p>

                        <div className="flex items-center gap-3">
                          <Link to={`/workshops/${workshop.id}`}>
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>
                          </Link>
                          {workshop.materials && workshop.materials.length > 0 && (
                            <Button variant="outline" size="sm" className="gap-2">
                              <Download className="h-4 w-4" />
                              Access Materials ({workshop.materials.length})
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl mb-2">No Completed Workshops</h3>
                <p className="text-gray-600">
                  Your completed workshops will appear here.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="materials">
          <div className="grid md:grid-cols-2 gap-6">
            {registeredWorkshops.map(workshop => {
              if (!workshop.materials || workshop.materials.length === 0) return null;
              
              return (
                <Card key={workshop.id}>
                  <CardHeader>
                    <CardTitle className="text-lg">{workshop.title}</CardTitle>
                    <p className="text-sm text-gray-600">
                      {workshop.materials.length} material(s) available
                    </p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {workshop.materials.map(material => (
                        <div 
                          key={material.id} 
                          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                              {getMaterialIcon(material.type)}
                            </div>
                            <div>
                              <p className="font-medium text-sm">{material.name}</p>
                              <p className="text-xs text-gray-500">
                                {material.type.toUpperCase()} • {new Date(material.uploadedAt).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <Button size="sm" variant="ghost" className="gap-2">
                            {material.type === 'link' ? (
                              <>
                                <ExternalLink className="h-4 w-4" />
                                Open
                              </>
                            ) : (
                              <>
                                <Download className="h-4 w-4" />
                                Download
                              </>
                            )}
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {registeredWorkshops.every(w => !w.materials || w.materials.length === 0) && (
            <Card>
              <CardContent className="p-12 text-center">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl mb-2">No Materials Available</h3>
                <p className="text-gray-600">
                  Training materials will be available after workshop completion.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}