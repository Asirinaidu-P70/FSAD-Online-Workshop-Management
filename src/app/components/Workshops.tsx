import { useState } from 'react';
import { Link } from 'react-router';
import { mockWorkshops } from '../lib/mockData';
import { Card, CardContent, CardFooter } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Input } from './ui/input';
import { Calendar, Clock, Users, Search, Filter } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Workshops() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [levelFilter, setLevelFilter] = useState('all');

  const categories = ['all', ...new Set(mockWorkshops.map(w => w.category))];
  const levels = ['all', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredWorkshops = mockWorkshops.filter(workshop => {
    const matchesSearch = workshop.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          workshop.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || workshop.category === categoryFilter;
    const matchesLevel = levelFilter === 'all' || workshop.level === levelFilter;
    return matchesSearch && matchesCategory && matchesLevel;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl mb-2">
          Available Workshops
        </h1>
        <p className="text-gray-600">
          Discover and register for upcoming training sessions
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search workshops..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger>
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map(category => (
                <SelectItem key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={levelFilter} onValueChange={setLevelFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Level" />
            </SelectTrigger>
            <SelectContent>
              {levels.map(level => (
                <SelectItem key={level} value={level}>
                  {level === 'all' ? 'All Levels' : level}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Workshop Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredWorkshops.map(workshop => (
          <Card key={workshop.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-48">
              <ImageWithFallback
                src={workshop.image}
                alt={workshop.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3">
                <Badge 
                  variant={workshop.status === 'upcoming' ? 'default' : 
                           workshop.status === 'ongoing' ? 'secondary' : 'outline'}
                >
                  {workshop.status}
                </Badge>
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

              <div className="space-y-2 text-sm text-gray-600">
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
                  <Users className="h-4 w-4" />
                  {workshop.enrolledCount} / {workshop.maxParticipants} enrolled
                </div>
              </div>

              <div className="mt-4 pt-4 border-t">
                <p className="text-sm text-gray-600">
                  Instructor: <span className="text-gray-900">{workshop.instructor}</span>
                </p>
              </div>
            </CardContent>

            <CardFooter className="p-6 pt-0">
              <Link to={`/workshops/${workshop.id}`} className="w-full">
                <Button className="w-full">
                  View Details
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>

      {filteredWorkshops.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-500">No workshops found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
