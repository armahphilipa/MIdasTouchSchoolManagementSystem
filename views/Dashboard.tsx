
import React, { useState } from 'react';
import { User, UserRole, Student, Invoice } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  Users, 
  TrendingUp, 
  Calendar, 
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  FileText,
  UserPlus,
  Loader2,
  CheckCircle2,
  Smartphone,
  ShieldCheck,
  GraduationCap,
  DollarSign,
  Activity,
  Sparkles,
  Zap,
  BrainCircuit
} from 'lucide-react';

interface DashboardProps {
  user: User;
  students: Student[];
  invoices: Invoice[];
  onAction?: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, students, invoices, onAction }) => {
  const [isGenerating, setIsGenerating] = useState(false);

  const isAdmin = user.role === UserRole.ADMIN;
  const isTeacher = user.role === UserRole.TEACHER;
  const isParent = user.role === UserRole.PARENT;
  const isStudent = user.role === UserRole.STUDENT;

  const attendanceData = [
    { name: 'Mon', rate: 94 },
    { name: 'Tue', rate: 96 },
    { name: 'Wed', rate: 92 },
    { name: 'Thu', rate: 95 },
    { name: 'Fri', rate: 98 },
  ];

  const revenueData = [
    { name: 'Jan', amount: 45000 },
    { name: 'Feb', amount: 52000 },
    { name: 'Mar', amount: 48000 },
    { name: 'Apr', amount: 61000 },
    { name: 'May', amount: 55000 },
  ];

  const stats = [
    { label: 'Enrolled Today', value: '1,284', icon: Users, color: 'bg-blue-500', trend: '+2.5%', isUp: true },
    { label: 'Avg Attendance', value: '94.2%', icon: Calendar, color: 'bg-emerald-500', trend: '+0.4%', isUp: true },
    { label: 'Revenue (GHS)', value: '₵124.5k', icon: TrendingUp, color: 'bg-indigo-500', trend: '+12%', isUp: true },
    { label: 'Late Fees', value: '12', icon: AlertCircle, color: 'bg-rose-500', trend: '-2', isUp: false },
  ];

  const handleGenerateReport = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      onAction?.('7.1');
    }, 2000);
  };

  return (
    <div className="space-y-6 md:space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">System Intelligence</h1>
          <p className="text-slate-500 font-medium mt-1">Institutional status for <span className="text-indigo-600 font-bold">{user.name}</span> • <span className="uppercase text-[10px] tracking-widest bg-indigo-50 text-indigo-600 px-2 py-1 rounded-lg font-black ml-2">{user.role}</span></p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <button 
            onClick={handleGenerateReport}
            disabled={isGenerating}
            className="w-full sm:w-auto px-6 py-4 bg-white border-2 border-slate-100 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:border-indigo-600 transition-all shadow-sm flex items-center justify-center gap-3"
          >
            {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />}
            Compile Analytics
          </button>
          {isAdmin && (
            <button 
              onClick={() => onAction?.('7.1')}
              className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-3"
            >
              <UserPlus className="w-4 h-4" />
              New Admission
            </button>
          )}
        </div>
      </div>

      {/* AI Intelligence Insight Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-blue-900 to-indigo-950 p-1 rounded-[2.5rem] md:rounded-[3.5rem] shadow-3xl shadow-indigo-200/50 group overflow-hidden relative">
         <div className="absolute top-0 right-0 p-12 text-white/5 pointer-events-none group-hover:rotate-12 transition-transform duration-1000">
           <BrainCircuit size={240} />
         </div>
         <div className="bg-white/5 backdrop-blur-3xl p-8 md:p-12 rounded-[2.3rem] md:rounded-[3.3rem] flex flex-col lg:flex-row items-center gap-10 relative z-10 border border-white/10">
            <div className="w-20 h-20 md:w-24 md:h-24 bg-indigo-600 rounded-[2rem] flex items-center justify-center text-white shadow-2xl animate-float">
               <Sparkles size={40} />
            </div>
            <div className="flex-1 text-center lg:text-left">
               <h2 className="text-2xl md:text-3xl font-black text-white mb-2">EduGenius Intelligence Insight</h2>
               <p className="text-indigo-200 text-sm md:text-base font-medium max-w-2xl">
                 Neural analysis detected a 4.2% increase in Mathematics proficiency across Grade 10. Financial ingestion is at 92% parity for 1st Term 2024.
               </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
               <button className="px-8 py-4 bg-white text-indigo-900 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-indigo-50 transition-all flex items-center justify-center gap-2">
                 <Zap className="w-4 h-4" /> Automated Summaries
               </button>
            </div>
         </div>
      </div>

      {isAdmin && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 hover:-translate-y-1 transition-all">
              <div className="flex items-start justify-between">
                <div className={`${stat.color} p-3 md:p-4 rounded-2xl text-white shadow-xl`}>
                  <stat.icon size={24} />
                </div>
                <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${stat.isUp ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {stat.trend}
                  {stat.isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                </div>
              </div>
              <div className="mt-6 md:mt-8">
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">{stat.label}</p>
                <h3 className="text-2xl md:text-3xl font-black text-slate-900 leading-none">{stat.value}</h3>
              </div>
            </div>
          ))}
        </div>
      )}

      {(isAdmin || isTeacher) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10">
          <div className="bg-white p-6 md:p-10 rounded-[2.5rem] md:rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 md:mb-10 gap-4">
              <div>
                <h3 className="text-xl font-black text-slate-800">Attendance Persistence</h3>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">1st Term Weekly Average</p>
              </div>
              <select className="bg-slate-50 border-none text-[10px] font-black text-slate-500 focus:ring-0 rounded-xl px-4 py-2 uppercase tracking-widest w-fit outline-none">
                <option>Week 12</option>
                <option>All Term</option>
              </select>
            </div>
            <div className="h-64 md:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 'bold'}} dy={15} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 'bold'}} unit="%" />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="rate" fill="#6366f1" radius={[10, 10, 0, 0]} barSize={48} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-6 md:p-10 rounded-[2.5rem] md:rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 md:mb-10 gap-4">
              <div>
                <h3 className="text-xl font-black text-slate-800">{isAdmin ? 'Fee Ingestion History' : 'Assessment Scores'}</h3>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Performance Benchmarks</p>
              </div>
              <button className="text-indigo-600 text-[10px] font-black uppercase tracking-widest hover:underline w-fit">View Full Ledger</button>
            </div>
            <div className="h-64 md:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 'bold'}} dy={15} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 'bold'}} />
                  <Tooltip 
                     contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="amount" stroke="#6366f1" fillOpacity={1} fill="url(#colorRev)" strokeWidth={4} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {(isParent || isStudent) && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-10">
           <div className="lg:col-span-2 space-y-6 md:space-y-8">
              <div className="bg-indigo-900 p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] text-white shadow-3xl relative overflow-hidden group">
                 <ShieldCheck className="absolute -right-10 -bottom-10 w-48 h-48 md:w-64 md:h-64 text-indigo-500/10 -rotate-12 group-hover:rotate-0 transition-transform duration-1000" />
                 <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 md:gap-10">
                    <div className="w-24 h-24 md:w-28 md:h-28 bg-white/10 backdrop-blur-xl rounded-[2rem] md:rounded-[2.5rem] flex items-center justify-center text-4xl font-black border border-white/20">T</div>
                    <div className="text-center md:text-left">
                       <h2 className="text-2xl md:text-3xl font-black mb-2">Student Profile: Timmy Johnson</h2>
                       <p className="text-indigo-300 font-bold uppercase tracking-widest text-xs mb-6">Grade 10 • 1st Term 2024 Cycle</p>
                       <div className="flex flex-wrap justify-center md:justify-start gap-4">
                          <div className="bg-white/10 px-4 md:px-5 py-3 rounded-2xl border border-white/5 backdrop-blur-md">
                             <p className="text-[10px] font-black text-indigo-400 uppercase leading-none mb-1">GPA</p>
                             <p className="text-lg md:text-xl font-black">3.82</p>
                          </div>
                          <div className="bg-white/10 px-4 md:px-5 py-3 rounded-2xl border border-white/5 backdrop-blur-md">
                             <p className="text-[10px] font-black text-indigo-400 uppercase leading-none mb-1">Rank</p>
                             <p className="text-lg md:text-xl font-black">#4 / 120</p>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8">
                 <div className="bg-white p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] border border-slate-100 shadow-xl">
                    <h4 className="text-lg font-black text-slate-900 mb-6 md:mb-8 flex items-center gap-4"><DollarSign className="text-indigo-600" /> Fee Status</h4>
                    <div className="space-y-6">
                       <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b gap-4">
                          <div><p className="text-[10px] font-black text-slate-400 uppercase mb-1">Outstanding Balance</p><p className="text-2xl md:text-3xl font-black text-slate-900">₵1,500.00</p></div>
                          <button className="px-6 py-3 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-all">Pay Now</button>
                       </div>
                       <div className="flex items-center gap-3 text-rose-500 bg-rose-50 p-4 rounded-2xl border border-rose-100">
                          <AlertCircle size={16} />
                          <p className="text-[10px] font-black uppercase">Due in 5 days (1st Term Tuition)</p>
                       </div>
                    </div>
                 </div>
                 <div className="bg-white p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] border border-slate-100 shadow-xl">
                    <h4 className="text-lg font-black text-slate-900 mb-6 md:mb-8 flex items-center gap-4"><Activity className="text-indigo-600" /> Latest Academic</h4>
                    <div className="space-y-4">
                       {[
                         { sub: 'Mathematics', score: '92%', status: 'Exam' },
                         { sub: 'Physics', score: '88%', status: 'Quiz' },
                       ].map((m, i) => (
                         <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border transition-colors hover:bg-slate-100/50">
                            <div><p className="font-black text-slate-800 text-sm">{m.sub}</p><p className="text-[9px] font-bold text-slate-400 uppercase">{m.status}</p></div>
                            <span className="text-lg font-black text-indigo-600">{m.score}</span>
                         </div>
                       ))}
                    </div>
                 </div>
              </div>
           </div>
           
           <div className="space-y-6 md:space-y-8">
              <div className="bg-white p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] border border-slate-100 shadow-xl">
                 <h3 className="text-xl font-black text-slate-900 mb-8">Notices</h3>
                 <div className="space-y-6">
                    <div className="flex gap-4">
                       <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0 border border-amber-100 shadow-sm"><Calendar size={20}/></div>
                       <div><p className="text-sm font-black text-slate-900 leading-tight">1st Term Exams</p><p className="text-[10px] text-slate-400 mt-1 font-medium">Starting June 12th, 2024. Hall assignments now live.</p></div>
                    </div>
                    <div className="flex gap-4">
                       <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-500 flex items-center justify-center shrink-0 border border-indigo-100 shadow-sm"><Activity size={20}/></div>
                       <div><p className="text-sm font-black text-slate-900 leading-tight">Sports Day Gear</p><p className="text-[10px] text-slate-400 mt-1 font-medium">Please collect house shirts from the bursar.</p></div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
