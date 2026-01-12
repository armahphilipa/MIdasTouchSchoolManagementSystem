
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { 
  ShieldCheck, 
  Mail, 
  Lock, 
  User as UserIcon, 
  ArrowRight, 
  Loader2, 
  GraduationCap, 
  Users, 
  AlertCircle, 
  ChevronLeft,
  School,
  Heart,
  Sparkles,
  LayoutDashboard,
  Fingerprint
} from 'lucide-react';

interface AuthProps {
  onLogin: (user: User) => void;
  allUsers: User[];
}

type PortalType = 'STAFF' | 'FAMILY' | null;

const Auth: React.FC<AuthProps> = ({ onLogin, allUsers }) => {
  const [portal, setPortal] = useState<PortalType>(null);
  const [view, setView] = useState<'login' | 'signup' | 'forgot'>('login');
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.STUDENT);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const foundUser = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    // Validate that the user belongs to the selected portal
    if (foundUser) {
      const isStaff = foundUser.role === UserRole.ADMIN || foundUser.role === UserRole.TEACHER;
      if (portal === 'STAFF' && !isStaff) {
        setErrorMessage("This account is registered as a Student/Parent. Please use the Family Hub.");
        return;
      }
      if (portal === 'FAMILY' && isStaff) {
        setErrorMessage("Faculty accounts must use the Staff Terminal.");
        return;
      }
    }

    setIsLoading(true);
    
    setTimeout(() => {
      if (foundUser) {
        setIsLoading(false);
        onLogin(foundUser);
      } else if (view === 'signup') {
        // Simple simulation for signup
        const newUser: User = {
          id: `u-${Date.now()}`,
          name: email.split('@')[0],
          email,
          role: portal === 'STAFF' ? UserRole.TEACHER : UserRole.STUDENT,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
        };
        setIsLoading(false);
        onLogin(newUser);
      } else {
        setIsLoading(false);
        setErrorMessage("Credential mismatch: Account not recognized in this portal.");
      }
    }, 1800);
  };

  const portalConfigs = {
    STAFF: {
      title: 'Staff Terminal',
      subtitle: 'Institutional Administration',
      color: 'indigo',
      icon: ShieldCheck,
      bg: 'bg-slate-950',
      accent: 'bg-indigo-600',
      allowedRoles: [UserRole.TEACHER, UserRole.ADMIN]
    },
    FAMILY: {
      title: 'Family Hub',
      subtitle: 'Parent & Student Portal',
      color: 'rose',
      icon: Heart,
      bg: 'bg-indigo-950',
      accent: 'bg-rose-500',
      allowedRoles: [UserRole.STUDENT, UserRole.PARENT]
    }
  };

  if (!portal) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 relative overflow-hidden transition-all duration-700">
        {/* Animated Background Orbs */}
        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none overflow-hidden">
           <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-indigo-600 rounded-full blur-[150px] animate-pulse"></div>
           <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-emerald-600 rounded-full blur-[150px] animate-pulse delay-700"></div>
        </div>

        <div className="w-full max-w-4xl relative z-10 space-y-12 text-center">
           <div className="space-y-4 animate-in fade-in slide-in-from-top-8 duration-700">
              <div className="w-24 h-24 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-2xl">
                 <School size={48} className="text-white" />
              </div>
              <h1 className="text-5xl md:text-6xl font-black text-white tracking-tighter">
                Welcome to <span className="text-indigo-500">Midas Touch EduStream</span> Pro
              </h1>
              <p className="text-slate-400 text-lg font-medium max-w-lg mx-auto">
                Select your specialized gateway to access the institutional network.
              </p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
              <button 
                onClick={() => setPortal('STAFF')}
                className="group relative bg-white/5 backdrop-blur-3xl p-10 rounded-[3.5rem] border border-white/10 text-left transition-all hover:bg-white/10 hover:-translate-y-2 hover:shadow-[0_40px_80px_rgba(0,0,0,0.4)]"
              >
                 <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white mb-8 shadow-xl group-hover:scale-110 transition-transform">
                    <ShieldCheck size={32} />
                 </div>
                 <h3 className="text-2xl font-black text-white mb-2">Faculty Terminal</h3>
                 <p className="text-slate-400 font-medium text-sm leading-relaxed mb-8">
                   Administrative dashboard for grading, attendance, and staffing services.
                 </p>
                 <div className="flex items-center gap-2 text-indigo-400 font-black text-[10px] uppercase tracking-widest">
                    Enter Gateway <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                 </div>
              </button>

              <button 
                onClick={() => setPortal('FAMILY')}
                className="group relative bg-white/5 backdrop-blur-3xl p-10 rounded-[3.5rem] border border-white/10 text-left transition-all hover:bg-white/10 hover:-translate-y-2 hover:shadow-[0_40px_80px_rgba(0,0,0,0.4)]"
              >
                 <div className="w-16 h-16 bg-rose-500 rounded-2xl flex items-center justify-center text-white mb-8 shadow-xl group-hover:scale-110 transition-transform">
                    <Heart size={32} />
                 </div>
                 <h3 className="text-2xl font-black text-white mb-2">Family Hub</h3>
                 <p className="text-slate-400 font-medium text-sm leading-relaxed mb-8">
                   Unified portal for students and parents to track academic excellence.
                 </p>
                 <div className="flex items-center gap-2 text-rose-400 font-black text-[10px] uppercase tracking-widest">
                    Enter Portal <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                 </div>
              </button>
           </div>

           <div className="pt-8 flex items-center justify-center gap-12 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] opacity-50">
              <span className="flex items-center gap-2"><Fingerprint size={14}/> Secure-Sync</span>
              <span className="flex items-center gap-2"><LayoutDashboard size={14}/> Pro v4.2</span>
              <span className="flex items-center gap-2"><Sparkles size={14}/> AI-Enabled</span>
           </div>
        </div>
      </div>
    );
  }

  const config = portalConfigs[portal];

  return (
    <div className={`min-h-screen ${config.bg} flex items-center justify-center p-4 md:p-6 relative overflow-hidden transition-colors duration-1000`}>
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none overflow-hidden">
         <div className={`absolute -top-20 -left-20 w-96 h-96 ${config.accent} rounded-full blur-[120px] animate-pulse`}></div>
         <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-emerald-600 rounded-full blur-[120px] animate-pulse"></div>
      </div>

      <div className="w-full max-w-[540px] relative z-10 animate-in zoom-in-95 duration-500">
        <button 
          onClick={() => setPortal(null)}
          className="absolute -top-16 left-0 text-slate-400 flex items-center gap-2 font-black text-[10px] uppercase tracking-widest hover:text-white transition-colors"
        >
          <ChevronLeft size={16} /> Back to Selection
        </button>

        <div className="bg-white/10 backdrop-blur-3xl p-1 rounded-[2.5rem] md:rounded-[3.5rem] border border-white/10 shadow-3xl">
           <div className="bg-white p-6 md:p-12 rounded-[2.3rem] md:rounded-[3rem] shadow-inner">
              <div className="flex flex-col items-center text-center mb-8 md:mb-10">
                 <div className={`w-16 h-16 md:w-20 md:h-20 ${config.accent} rounded-2xl md:rounded-3xl flex items-center justify-center text-white shadow-2xl mb-6`}>
                    <config.icon className="w-8 h-8 md:w-10 md:h-10" />
                 </div>
                 <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">{config.title}</h1>
                 <p className="text-slate-400 font-bold uppercase tracking-widest text-[9px] md:text-[10px] mt-2">{config.subtitle}</p>
              </div>

              <div className="flex p-1 bg-slate-100 rounded-2xl mb-8 md:mb-10">
                 <button 
                  onClick={() => setView('login')} 
                  className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${view === 'login' ? `bg-white ${config.color === 'rose' ? 'text-rose-500' : 'text-indigo-600'} shadow-sm` : 'text-slate-500'}`}
                 >
                    {portal === 'STAFF' ? 'Staff Login' : 'Student/Parent Login'}
                 </button>
                 <button 
                  onClick={() => setView('signup')} 
                  className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${view === 'signup' ? `bg-white ${config.color === 'rose' ? 'text-rose-500' : 'text-indigo-600'} shadow-sm` : 'text-slate-500'}`}
                 >
                    Account Request
                 </button>
              </div>

              {errorMessage && (
                <div className="mb-6 p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start gap-3 animate-in slide-in-from-top-2">
                  <AlertCircle className="text-rose-500 shrink-0 mt-0.5" size={18} />
                  <p className="text-[11px] md:text-xs font-bold text-rose-700 leading-relaxed">{errorMessage}</p>
                </div>
              )}

              {view !== 'forgot' ? (
                <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
                   <div className="space-y-2">
                      <div className="relative">
                         <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300"><Mail size={18}/></div>
                         <input 
                          type="email" 
                          required 
                          value={email} 
                          onChange={(e) => setEmail(e.target.value)} 
                          placeholder="Registered Email" 
                          className={`w-full pl-14 pr-6 py-4 md:py-5 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:${config.color === 'rose' ? 'border-rose-400' : 'border-indigo-500'} focus:bg-white font-bold text-slate-800 transition-all text-sm`} 
                         />
                      </div>
                   </div>

                   <div className="space-y-2">
                      <div className="relative">
                         <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300"><Lock size={18}/></div>
                         <input 
                          type="password" 
                          required 
                          value={password} 
                          onChange={(e) => setPassword(e.target.value)} 
                          placeholder="Secure Password" 
                          className={`w-full pl-14 pr-6 py-4 md:py-5 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:${config.color === 'rose' ? 'border-rose-400' : 'border-indigo-500'} focus:bg-white font-bold text-slate-800 transition-all text-sm`} 
                         />
                      </div>
                      <div className="flex justify-end">
                        <button type="button" onClick={() => setView('forgot')} className={`text-[9px] font-black text-slate-400 uppercase hover:${config.color === 'rose' ? 'text-rose-500' : 'text-indigo-600'} transition-colors`}>
                          Lost Credentials?
                        </button>
                      </div>
                   </div>

                   <button 
                    type="submit" 
                    disabled={isLoading} 
                    className={`w-full py-5 md:py-6 ${portal === 'STAFF' ? 'bg-slate-900' : 'bg-indigo-600'} text-white rounded-[1.5rem] md:rounded-[1.75rem] font-black md:text-lg shadow-2xl hover:bg-black hover:-translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-70`}
                   >
                     {isLoading ? <Loader2 className="animate-spin size-5 md:size-6" /> : <Fingerprint size={20}/>}
                     {view === 'login' ? 'Authenticate' : 'Initiate Request'}
                   </button>
                </form>
              ) : (
                <div className="space-y-8 animate-in slide-in-from-bottom-2 text-center">
                   <h4 className="text-xl font-black text-slate-900">Reset Security Token</h4>
                   <div className="relative">
                      <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300"><Mail size={18}/></div>
                      <input type="email" placeholder="Verification Email" className="w-full pl-14 pr-6 py-5 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-indigo-500 font-bold text-sm" />
                   </div>
                   <button onClick={() => setView('login')} className={`w-full py-5 ${config.accent} text-white rounded-2xl font-black text-xs uppercase shadow-xl`}>Send Magic Link</button>
                   <button onClick={() => setView('login')} className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-900">Return to Login</button>
                </div>
              )}

              <div className="mt-10 md:mt-12 flex flex-col items-center gap-4 text-center">
                 <p className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-tighter max-w-[300px]">
                    Internal institutional access. Session data is strictly audited for integrity.
                 </p>
                 <div className="flex items-center gap-4">
                    <span className="text-[8px] md:text-[9px] font-black text-indigo-500 uppercase tracking-widest flex items-center gap-1"><ShieldCheck size={10}/> Cryptographically Secure</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
