import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { CheckCircle, Clock, AlertTriangle, ListTodo } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get('/api/dashboard');
        setStats(res.data);
      } catch (error) {
        console.error('Failed to fetch stats', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;

  const statCards = [
    { title: 'Total Tasks', value: stats?.totalTasks || 0, icon: ListTodo, color: 'text-blue-500', bg: 'bg-blue-100' },
    { title: 'Completed', value: stats?.completedTasks || 0, icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-100' },
    { title: 'In Progress', value: stats?.inProgressTasks || 0, icon: Clock, color: 'text-yellow-500', bg: 'bg-yellow-100' },
    { title: 'Overdue', value: stats?.overdueTasks || 0, icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-100' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Welcome back, {user?.name}!</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-1">{stat.title}</p>
                <h3 className="text-3xl font-bold text-gray-800">{stat.value}</h3>
              </div>
              <div className={`p-3 rounded-full ${stat.bg}`}>
                <Icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 bg-white p-6 rounded-xl shadow-sm border">
         <h2 className="text-xl font-bold mb-4">Quick Overview</h2>
         <p className="text-gray-600">
           {user?.role === 'Admin' 
            ? 'As an Admin, you can create new projects and assign tasks to your team members from the Projects and Tasks pages.'
            : 'As a Member, you can view your assigned tasks and update their status. Keep your tasks up to date!'}
         </p>
      </div>
    </div>
  );
};

export default Dashboard;
