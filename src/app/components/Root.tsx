import { Outlet, Link, useLocation } from 'react-router';
import { GraduationCap, LayoutDashboard, BookOpen, UserCircle, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { useState } from 'react';
import { Toaster } from './ui/sonner';
import { useAuth } from '../lib/authContext';
import { useNavigate } from 'react-router';
import { Badge } from './ui/badge';

export function Root() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Don't show header/footer on login page
  if (location.pathname === '/login') {
    return (
      <>
        <Toaster position="top-center" />
        <Outlet />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="top-center" />
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <GraduationCap className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-semibold">WorkshopHub</span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link 
                to="/workshops" 
                className={`flex items-center gap-2 hover:text-blue-600 transition-colors ${
                  location.pathname.includes('/workshops') ? 'text-blue-600' : 'text-gray-600'
                }`}
              >
                <BookOpen className="h-4 w-4" />
                Workshops
              </Link>
              
              {isAuthenticated && (
                <>
                  <Link 
                    to="/dashboard" 
                    className={`flex items-center gap-2 hover:text-blue-600 transition-colors ${
                      location.pathname === '/dashboard' ? 'text-blue-600' : 'text-gray-600'
                    }`}
                  >
                    <UserCircle className="h-4 w-4" />
                    My Dashboard
                  </Link>
                  
                  {user?.role === 'admin' && (
                    <Link 
                      to="/admin" 
                      className={`flex items-center gap-2 hover:text-blue-600 transition-colors ${
                        location.pathname === '/admin' ? 'text-blue-600' : 'text-gray-600'
                      }`}
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      Admin Panel
                    </Link>
                  )}
                </>
              )}
            </nav>

            <div className="flex items-center gap-3">
              {isAuthenticated && user ? (
                <>
                  <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-lg">
                    <UserCircle className="h-4 w-4 text-gray-600" />
                    <span className="text-sm font-medium">{user.name}</span>
                    <Badge variant={user.role === 'admin' ? 'default' : 'secondary'} className="text-xs">
                      {user.role}
                    </Badge>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleLogout}
                    className="gap-2"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </Button>
                </>
              ) : (
                <Link to="/login">
                  <Button size="sm">
                    Sign In
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="bg-white border-t mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-gray-600 text-sm">
            © 2026 WorkshopHub. Empowering learning and skill development.
          </div>
        </div>
      </footer>
    </div>
  );
}