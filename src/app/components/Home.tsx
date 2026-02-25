import { Link } from 'react-router';
import { ArrowRight, Users, Calendar, BookOpen, Award } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

export function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl mb-6">
              Transform Your Skills with Expert-Led Workshops
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Join interactive online training sessions designed to advance your career and enhance your expertise
            </p>
            <Link to="/workshops">
              <Button size="lg" variant="secondary" className="gap-2">
                Explore Workshops
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl text-center mb-12">
            Why Choose WorkshopHub?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="mb-2">Expert Instructors</h3>
                <p className="text-gray-600 text-sm">
                  Learn from industry professionals with years of real-world experience
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="mb-2">Flexible Scheduling</h3>
                <p className="text-gray-600 text-sm">
                  Choose from various time slots that fit your schedule
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="mb-2">Rich Resources</h3>
                <p className="text-gray-600 text-sm">
                  Access comprehensive materials and recordings after each session
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-6 w-6 text-orange-600" />
                </div>
                <h3 className="mb-2">Certificates</h3>
                <p className="text-gray-600 text-sm">
                  Earn certificates of completion to showcase your new skills
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl text-center mb-12">
            Popular Categories
          </h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              'Web Development',
              'Design',
              'Data Science',
              'Cloud Computing',
              'Mobile Development',
              'Project Management',
            ].map((category) => (
              <Card key={category} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <p>{category}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-blue-600 text-white rounded-2xl p-12 text-center">
            <h2 className="text-3xl mb-4">
              Ready to Start Learning?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Browse our upcoming workshops and reserve your spot today
            </p>
            <Link to="/workshops">
              <Button size="lg" variant="secondary">
                View All Workshops
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
