import React, { useEffect, useState } from 'react';
import { 
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell
} from 'recharts';
import { Users, Calendar, DollarSign, TrendingUp, Sparkles, CheckCircle } from 'lucide-react';
import { UserRole, AttendanceRecord } from '../types';
import { MOCK_ATTENDANCE, MOCK_TRANSACTIONS } from '../constants';
import { generatePerformanceInsight } from '../services/geminiService';

interface DashboardProps {
  userRole: UserRole;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const StatCard: React.FC<{ title: string; value: string; icon: React.ElementType; trend?: string }> = ({ title, value, icon: Icon, trend }) => (
  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
    <div className="flex items-center justify-between mb-4">
      <div className="p-3 bg-blue-50 rounded-lg">
        <Icon className="w-6 h-6 text-blue-600" />
      </div>
      {trend && <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">{trend}</span>}
    </div>
    <h3 className="text-slate-500 text-sm font-medium mb-1">{title}</h3>
    <p className="text-2xl font-bold text-slate-800">{value}</p>
  </div>
);

export const Dashboard: React.FC<DashboardProps> = ({ userRole }) => {
  const [aiInsight, setAiInsight] = useState<string>("Generating insights...");

  useEffect(() => {
    // Simulate fetching AI insights on mount
    const fetchInsight = async () => {
      if (userRole === UserRole.STUDENT) {
         const insight = await generatePerformanceInsight(MOCK_ATTENDANCE, MOCK_TRANSACTIONS);
         setAiInsight(insight);
      } else {
        setAiInsight("System operating at 98% efficiency. No anomalies detected in campus network.");
      }
    };
    fetchInsight();
  }, [userRole]);

  const renderStudentDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Overall Attendance" value="87%" icon={Users} trend="+2.5%" />
        <StatCard title="Upcoming Events" value="3" icon={Calendar} />
        <StatCard title="Pending Fees" value="$500" icon={DollarSign} />
        <StatCard title="CGPA" value="3.8" icon={TrendingUp} trend="Top 10%" />
      </div>

      {/* AI Insight Banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
          <Sparkles className="w-48 h-48" />
        </div>
        <div className="relative z-10">
          <h3 className="text-lg font-semibold flex items-center mb-2">
            <Sparkles className="w-5 h-5 mr-2" />
            AI Academic Assistant
          </h3>
          <p className="text-indigo-100 max-w-3xl">
            {aiInsight}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Attendance Trends</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_ATTENDANCE}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{fill: '#f1f5f9'}}
                />
                <Bar dataKey="percentage" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Fee Status</h3>
          <div className="h-64 flex items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Paid', value: 2650 },
                      { name: 'Pending', value: 500 }
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {MOCK_ATTENDANCE.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? '#22c55e' : '#eab308'} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
             </ResponsiveContainer>
          </div>
          <div className="flex justify-center space-x-6 text-sm">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span className="text-slate-600">Paid</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
              <span className="text-slate-600">Pending</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAdminDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Students" value="12,450" icon={Users} trend="+12%" />
        <StatCard title="Total Faculty" value="480" icon={Users} />
        <StatCard title="Monthly Revenue" value="$1.2M" icon={DollarSign} trend="+8%" />
        <StatCard title="Avg. Attendance" value="82%" icon={CheckCircle} trend="-1.4%" />
      </div>
      
      {/* Admin Chart */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Campus-wide Revenue vs Expenses</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={[
                { month: 'Jan', rev: 4000, exp: 2400 },
                { month: 'Feb', rev: 3000, exp: 1398 },
                { month: 'Mar', rev: 2000, exp: 9800 },
                { month: 'Apr', rev: 2780, exp: 3908 },
                { month: 'May', rev: 1890, exp: 4800 },
                { month: 'Jun', rev: 2390, exp: 3800 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="rev" stroke="#2563eb" strokeWidth={3} dot={{r: 4}} />
                <Line type="monotone" dataKey="exp" stroke="#ef4444" strokeWidth={3} dot={{r: 4}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
      </div>
    </div>
  );

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">
          Welcome back, {userRole === UserRole.ADMIN ? 'Admin' : 'Student'}
        </h1>
        <p className="text-slate-500 mt-1">Here's what's happening on campus today.</p>
      </div>
      {userRole === UserRole.ADMIN ? renderAdminDashboard() : renderStudentDashboard()}
    </div>
  );
};