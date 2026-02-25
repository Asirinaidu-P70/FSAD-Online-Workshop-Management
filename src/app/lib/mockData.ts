export interface Workshop {
  id: string;
  title: string;
  description: string;
  instructor: string;
  date: string;
  time: string;
  duration: string;
  category: string;
  level: string;
  maxParticipants: number;
  enrolledCount: number;
  status: 'upcoming' | 'ongoing' | 'completed';
  image: string;
  materials?: Material[];
}

export interface Material {
  id: string;
  name: string;
  type: 'pdf' | 'video' | 'document' | 'link';
  url: string;
  uploadedAt: string;
}

export interface Registration {
  id: string;
  workshopId: string;
  userId: string;
  userName: string;
  userEmail: string;
  registeredAt: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}

export const mockWorkshops: Workshop[] = [
  {
    id: '1',
    title: 'Advanced React Patterns',
    description: 'Learn advanced React patterns including compound components, render props, and custom hooks to build scalable applications.',
    instructor: 'Sarah Johnson',
    date: '2026-03-15',
    time: '14:00',
    duration: '3 hours',
    category: 'Web Development',
    level: 'Advanced',
    maxParticipants: 50,
    enrolledCount: 35,
    status: 'upcoming',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
    materials: [
      { id: 'm1', name: 'Course Slides', type: 'pdf', url: '#', uploadedAt: '2026-03-01' },
      { id: 'm2', name: 'Code Examples', type: 'document', url: '#', uploadedAt: '2026-03-01' },
    ],
  },
  {
    id: '2',
    title: 'UI/UX Design Fundamentals',
    description: 'Master the fundamentals of user interface and user experience design with hands-on projects and real-world examples.',
    instructor: 'Michael Chen',
    date: '2026-03-18',
    time: '10:00',
    duration: '4 hours',
    category: 'Design',
    level: 'Beginner',
    maxParticipants: 40,
    enrolledCount: 28,
    status: 'upcoming',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
    materials: [],
  },
  {
    id: '3',
    title: 'Data Science with Python',
    description: 'Dive into data analysis, visualization, and machine learning using Python and popular libraries like pandas and scikit-learn.',
    instructor: 'Dr. Emily Rodriguez',
    date: '2026-03-20',
    time: '13:00',
    duration: '5 hours',
    category: 'Data Science',
    level: 'Intermediate',
    maxParticipants: 30,
    enrolledCount: 30,
    status: 'upcoming',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
    materials: [
      { id: 'm3', name: 'Dataset Files', type: 'document', url: '#', uploadedAt: '2026-03-05' },
      { id: 'm4', name: 'Notebook Guide', type: 'pdf', url: '#', uploadedAt: '2026-03-05' },
    ],
  },
  {
    id: '4',
    title: 'Cloud Architecture Basics',
    description: 'Learn cloud computing fundamentals, including infrastructure, services, and deployment strategies on AWS and Azure.',
    instructor: 'James Wilson',
    date: '2026-02-28',
    time: '15:00',
    duration: '3 hours',
    category: 'Cloud Computing',
    level: 'Beginner',
    maxParticipants: 45,
    enrolledCount: 42,
    status: 'completed',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
    materials: [
      { id: 'm5', name: 'Workshop Recording', type: 'video', url: '#', uploadedAt: '2026-03-01' },
      { id: 'm6', name: 'Architecture Diagrams', type: 'pdf', url: '#', uploadedAt: '2026-03-01' },
      { id: 'm7', name: 'Additional Resources', type: 'link', url: '#', uploadedAt: '2026-03-01' },
    ],
  },
  {
    id: '5',
    title: 'Mobile App Development',
    description: 'Build cross-platform mobile applications using React Native. Learn navigation, state management, and native features.',
    instructor: 'Lisa Anderson',
    date: '2026-03-22',
    time: '11:00',
    duration: '4 hours',
    category: 'Mobile Development',
    level: 'Intermediate',
    maxParticipants: 35,
    enrolledCount: 22,
    status: 'upcoming',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800',
    materials: [],
  },
  {
    id: '6',
    title: 'Agile Project Management',
    description: 'Understand agile methodologies, scrum practices, and effective team collaboration techniques for successful project delivery.',
    instructor: 'Robert Taylor',
    date: '2026-03-25',
    time: '09:00',
    duration: '3 hours',
    category: 'Project Management',
    level: 'Beginner',
    maxParticipants: 60,
    enrolledCount: 48,
    status: 'upcoming',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800',
    materials: [],
  },
];

export const mockRegistrations: Registration[] = [
  {
    id: 'r1',
    workshopId: '1',
    userId: 'u1',
    userName: 'John Doe',
    userEmail: 'john.doe@example.com',
    registeredAt: '2026-03-10T10:30:00',
    status: 'confirmed',
  },
  {
    id: 'r2',
    workshopId: '1',
    userId: 'u2',
    userName: 'Jane Smith',
    userEmail: 'jane.smith@example.com',
    registeredAt: '2026-03-11T14:20:00',
    status: 'confirmed',
  },
  {
    id: 'r3',
    workshopId: '3',
    userId: 'u3',
    userName: 'Alex Brown',
    userEmail: 'alex.brown@example.com',
    registeredAt: '2026-03-08T09:15:00',
    status: 'confirmed',
  },
  {
    id: 'r4',
    workshopId: '4',
    userId: 'u1',
    userName: 'John Doe',
    userEmail: 'john.doe@example.com',
    registeredAt: '2026-02-20T16:45:00',
    status: 'confirmed',
  },
];
