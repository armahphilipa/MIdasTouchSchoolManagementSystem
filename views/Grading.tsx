
import React, { useState, useMemo } from 'react';
import { Student } from '../types';
import { 
  Calculator, 
  FileText, 
  Settings, 
  Download, 
  Save, 
  PieChart, 
  BarChart3,
  Search,
  BookOpen,
  Scale,
  Percent,
  TrendingUp,
  AlertCircle,
  ChevronDown,
  Plus,
  Filter,
  CheckCircle2,
  MoreVertical,
  Activity,
  Layers,
  ArrowRight,
  Printer,
  FileCheck,
  MessageSquare,
  ShieldCheck,
  Loader2,
  ChevronLeft,
  Trophy,
  Medal,
  Award,
  ScrollText,
  Star,
  X,
  User as UserIcon,
  Check
} from 'lucide-react';

interface GradingProps {
  students: Student[];
  onAction: (id: string) => void;
}

type GradingScale = 'Percentage' | 'GPA_4' | 'Letter_Grade';
type AssessmentType = 'Formative' | 'Summative';

interface Assessment {
  id: string;
  name: string;
  date: string;
  type: AssessmentType;
  category: 'Homework' | 'Quiz' | 'Exam';
  maxScore: number;
}

const INITIAL_ASSESSMENTS: Assessment[] = [
  { id: 'AS-001', name: 'Algebra Fundamentals', date: '2024-05-10', type: 'Formative', category: 'Quiz', maxScore: 50 },
  { id: 'AS-002', name: 'Geometry Mid-term', date: '2024-05-22', type: 'Summative', category: 'Exam', maxScore: 100 },
  { id: 'AS-003', name: 'Problem Set #4', date: '2024-05-15', type: 'Formative', category: 'Homework', maxScore: 20 },
];

const Grading: React.FC<GradingProps> = ({ students, onAction }) => {
  const [weights, setWeights] = useState({
    homework: 20,
    quizzes: 30,
    exams: 50
  });

  const [activeSubTab, setActiveSubTab] = useState<'entry' | 'config' | 'assessments' | 'reports' | 'transcripts'>('entry');
  const [activeScale, setActiveScale] = useState<GradingScale>('Percentage');
  const [assessments, setAssessments] = useState<Assessment[]>(INITIAL_ASSESSMENTS);
  const [isSaving, setIsSaving] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Score Entry State
  const [enteringScoresFor, setEnteringScoresFor] = useState<Assessment | null>(null);
  const [tempScores, setTempScores] = useState<Record<string, number>>({});

  // Report Card State
  const [selectedReportStudent, setSelectedReportStudent] = useState<Student | null>(null);
  const [teacherComments, setTeacherComments] = useState("Excellent academic progress. Shows great aptitude in analytical problem solving.");
  const [isExporting, setIsExporting] = useState(false);
  const [showPrintPreview, setShowPrintPreview] = useState(false);

  const totalWeight = useMemo(() => weights.homework + weights.quizzes + weights.exams, [weights]);

  const convertScore = (score: number, scale: GradingScale) => {
    if (scale === 'GPA_4') return (score / 25).toFixed(2);
    if (scale === 'Letter_Grade') {
      if (score >= 90) return 'A';
      if (score >= 80) return 'B';
      if (score >= 70) return 'C';
      if (score >= 60) return 'D';
      return 'F';
    }
    return `${score}%`;
  };

  const handleSaveConfig = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      onAction('3.1');
      onAction('3.2');
    }, 1000);
  };

  const handleExportReport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      onAction('9.1'); // Fix complete
    }, 2000);
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const rankedStudents = useMemo(() => {
    return [...students].map(s => {
      const avg = s.academicHistory.length > 0 
        ? s.academicHistory.reduce((acc, curr) => acc + curr.grade, 0) / s.academicHistory.length 
        : 0;
      return { ...s, cumulativeAvg: avg };
    }).sort((a, b) => b.cumulativeAvg - a.cumulativeAvg);
  }, [students]);

  const handleEnterScores = (as: Assessment) => {
    setEnteringScoresFor(as);
    // Initialize temp scores with existing data if possible, else 0
    const initialScores: Record<string, number> = {};
    students.forEach(s => {
      initialScores[s.id] = Math.floor(Math.random() * as.maxScore); // Simulation
    });
    setTempScores(initialScores);
  };

  const saveScores = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setEnteringScoresFor(null);
      onAction('9.1');
    }, 1000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white p-8 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-indigo-600 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-indigo-200">
            <BookOpen className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Academic Control</h2>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Grade Engine & Performance Hub</p>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'entry', label: 'Weights', icon: Activity },
            { id: 'assessments', label: 'Scores', icon: Layers },
            { id: 'reports', label: 'Reports', icon: FileCheck },
            { id: 'transcripts', label: 'Transcripts', icon: ScrollText },
            { id: 'config', label: 'Setup', icon: Settings },
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${activeSubTab === tab.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeSubTab === 'transcripts' ? (
        <div className="space-y-8 animate-in slide-in-from-bottom-4">
           {/* Ranking Summary (3.5) */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             {rankedStudents.slice(0, 3).map((s, idx) => (
               <div key={s.id} className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-slate-100 relative overflow-hidden group hover:-translate-y-2 transition-all">
                  <div className={`absolute -top-4 -right-4 w-24 h-24 rotate-12 opacity-10 group-hover:rotate-45 transition-transform ${idx === 0 ? 'text-amber-500' : idx === 1 ? 'text-slate-400' : 'text-orange-400'}`}>
                    {idx === 0 ? <Trophy size={96} /> : idx === 1 ? <Medal size={96} /> : <Award size={96} />}
                  </div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-black text-lg ${idx === 0 ? 'bg-amber-500 shadow-amber-200' : idx === 1 ? 'bg-slate-400 shadow-slate-200' : 'bg-orange-400 shadow-orange-200'} shadow-lg`}>
                      #{idx + 1}
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Top Performer</p>
                      <h4 className="font-black text-slate-900 truncate">{s.name}</h4>
                    </div>
                  </div>
                  <div className="flex items-end justify-between">
                     <div>
                        <p className="text-3xl font-black text-indigo-600">{s.cumulativeAvg.toFixed(1)}%</p>
                        <p className="text-[10px] font-black text-slate-400 uppercase">Cumulative Avg</p>
                     </div>
                     <div className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[10px] font-black uppercase tracking-widest">
                       {convertScore(s.cumulativeAvg, 'GPA_4')} GPA
                     </div>
                  </div>
               </div>
             ))}
           </div>

           {/* Full Class Ranking Table (3.5) */}
           <div className="bg-white rounded-[3rem] shadow-3xl border border-slate-100 overflow-hidden">
             <div className="p-10 border-b border-slate-100 flex items-center justify-between bg-slate-50/40">
                <div>
                  <h3 className="text-2xl font-black text-slate-900">Transcript Registry</h3>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-1">Class Rankings • Academic Year 2023-2024</p>
                </div>
                <button 
                  onClick={() => onAction('3.5')}
                  className="px-8 py-4 bg-slate-900 text-white rounded-[1.5rem] text-[11px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-slate-200 flex items-center gap-3"
                >
                  <ScrollText className="w-5 h-5 text-indigo-400" /> Formalize Rankings
                </button>
             </div>

             <div className="overflow-x-auto">
               <table className="w-full text-left">
                 <thead>
                    <tr className="bg-white text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] border-b">
                      <th className="px-10 py-8">Rank</th>
                      <th className="px-10 py-8">Student Official Name</th>
                      <th className="px-10 py-8 text-center">Grade Level</th>
                      <th className="px-10 py-8 text-center">Avg Score</th>
                      <th className="px-10 py-8 text-right">Cumulative GPA</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                    {rankedStudents.map((s, idx) => (
                      <tr key={s.id} className="group hover:bg-slate-50 transition-all cursor-pointer">
                        <td className="px-10 py-10">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm border-2 ${idx < 3 ? 'bg-indigo-600 text-white border-transparent' : 'bg-white text-slate-400 border-slate-100'}`}>
                            {idx + 1}
                          </div>
                        </td>
                        <td className="px-10 py-10">
                           <div className="flex items-center gap-5">
                              <div className="w-12 h-12 rounded-2xl bg-white border-2 border-slate-100 flex items-center justify-center font-black text-slate-800 shadow-sm">{s.name[0]}</div>
                              <div>
                                 <p className="font-black text-slate-900 leading-none mb-1.5">{s.name}</p>
                                 <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">{s.id}</p>
                              </div>
                           </div>
                        </td>
                        <td className="px-10 py-10 text-center font-bold text-slate-600">
                           {s.grade}
                        </td>
                        <td className="px-10 py-10 text-center">
                           <div className="inline-flex items-center gap-2">
                             <span className="text-xl font-black text-slate-900">{s.cumulativeAvg.toFixed(1)}%</span>
                             <div className="flex gap-0.5">
                               {[1,2,3,4,5].map(star => (
                                 <Star key={star} size={8} className={`${s.cumulativeAvg >= (star * 20) ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`} />
                               ))}
                             </div>
                           </div>
                        </td>
                        <td className="px-10 py-10 text-right">
                           <div className="inline-block px-5 py-2 bg-indigo-50 text-indigo-600 rounded-2xl font-black text-lg shadow-sm border border-indigo-100">
                             {convertScore(s.cumulativeAvg, 'GPA_4')}
                           </div>
                        </td>
                      </tr>
                    ))}
                 </tbody>
               </table>
             </div>

             <div className="p-10 bg-indigo-900 text-white flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-6">
                   <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20"><ScrollText className="w-8 h-8 text-indigo-400" /></div>
                   <div>
                      <h4 className="text-xl font-black">Official Transcript Protocol</h4>
                      <p className="text-sm font-medium text-indigo-300 opacity-80">Ranks are computed dynamically based on the current academic weighting engine.</p>
                   </div>
                </div>
                <div className="flex gap-4">
                   <button className="px-8 py-4 bg-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/20 transition-all border border-white/10 flex items-center gap-2"><Printer size={16} /> Batch Print All</button>
                   <button className="px-8 py-4 bg-white text-indigo-900 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-50 transition-all shadow-xl flex items-center gap-2"><ArrowRight size={16} /> Export CSV Registry</button>
                </div>
             </div>
           </div>
        </div>
      ) : activeSubTab === 'reports' ? (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
           <div className="lg:col-span-1 space-y-4">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest ml-2">Select Student</h3>
              <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col max-h-[600px]">
                 <div className="p-4 border-b">
                    <div className="relative">
                       <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                       <input type="text" placeholder="Quick find..." className="w-full pl-9 pr-4 py-2 bg-slate-50 rounded-xl text-xs font-bold outline-none" />
                    </div>
                 </div>
                 <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
                    {students.map(s => (
                      <button key={s.id} onClick={() => setSelectedReportStudent(s)} className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${selectedReportStudent?.id === s.id ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-slate-50 text-slate-600'}`}>
                         <div className="w-8 h-8 rounded-lg bg-white border border-slate-100 flex items-center justify-center font-black text-xs">{s.name[0]}</div>
                         <div className="text-left min-w-0">
                            <p className="text-xs font-black truncate">{s.name}</p>
                            <p className="text-[9px] font-bold text-slate-400 uppercase">{s.id.split('-').pop()}</p>
                         </div>
                      </button>
                    ))}
                 </div>
              </div>
           </div>
           <div className="lg:col-span-3">
              {selectedReportStudent ? (
                <div className="space-y-6">
                   <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                         <button onClick={() => setSelectedReportStudent(null)} className="lg:hidden p-2 bg-white rounded-xl border"><ChevronLeft /></button>
                         <h3 className="text-lg font-black text-slate-900">Report Card Builder</h3>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => setShowPrintPreview(true)} className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase text-slate-600 flex items-center gap-2 hover:bg-slate-50"><Printer className="w-3.5 h-3.5" /> Print Layout</button>
                        <button onClick={handleExportReport} disabled={isExporting} className="px-6 py-2 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase flex items-center gap-2 hover:bg-indigo-700 shadow-lg shadow-indigo-100">
                          {isExporting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />} 
                          {isExporting ? 'Generating...' : 'Export Branded PDF'}
                        </button>
                      </div>
                   </div>
                   <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-slate-100 scale-[0.98] origin-top">
                         <div className="border-b-4 border-indigo-600 pb-6 mb-8 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                               <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-lg">E</div>
                               <div><h4 className="text-xl font-black text-slate-900 leading-none">MIDAS TOUCH EDUSTREAM PRO</h4><p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Excellence in Digital Education</p></div>
                            </div>
                            <div className="text-right"><h5 className="text-sm font-black text-slate-800">TERM REPORT CARD</h5><p className="text-[10px] font-bold text-slate-400">Academic Year 2023-2024</p></div>
                         </div>
                         <div className="grid grid-cols-3 gap-4 mb-10">
                            <div><p className="text-[9px] font-black text-slate-400 uppercase">Student Name</p><p className="text-sm font-black text-slate-900 uppercase">{selectedReportStudent.name}</p></div>
                            <div><p className="text-[9px] font-black text-slate-400 uppercase">ID / Grade</p><p className="text-sm font-black text-slate-900">{selectedReportStudent.id.split('-').pop()} / {selectedReportStudent.grade}</p></div>
                            <div><p className="text-[9px] font-black text-slate-400 uppercase">Issue Date</p><p className="text-sm font-black text-slate-900">{new Date().toLocaleDateString()}</p></div>
                         </div>
                         <table className="w-full mb-10">
                            <thead><tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase"><th className="px-4 py-3 text-left">Subject</th><th className="px-4 py-3 text-center">Score</th><th className="px-4 py-3 text-right">Grade</th></tr></thead>
                            <tbody className="divide-y">{selectedReportStudent.academicHistory.map((h, i) => (<tr key={i}><td className="px-4 py-3 text-sm font-bold text-slate-700">{h.subject}</td><td className="px-4 py-3 text-sm font-black text-center">{h.grade}%</td><td className="px-4 py-3 text-sm font-black text-right text-indigo-600">{convertScore(h.grade, 'Letter_Grade')}</td></tr>))}</tbody>
                         </table>
                         <div className="space-y-6">
                            <div><p className="text-[9px] font-black text-indigo-600 uppercase border-b border-indigo-100 pb-1 mb-2">Teacher's Remarks</p><p className="text-xs text-slate-600 font-medium italic leading-relaxed">"{teacherComments}"</p></div>
                            <div className="flex items-center justify-between pt-10"><div className="text-center w-32"><div className="h-px bg-slate-300 w-full mb-2"></div><p className="text-[9px] font-black text-slate-400 uppercase">Registrar</p></div><div className="text-center w-32"><div className="h-px bg-indigo-300 w-full mb-2"></div><p className="text-[9px] font-black text-indigo-600 uppercase">School Seal</p></div></div>
                         </div>
                      </div>
                      <div className="space-y-6">
                         <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100">
                            <h4 className="text-sm font-black text-slate-900 mb-6 flex items-center gap-2"><MessageSquare className="w-5 h-5 text-indigo-500" /> Qualitative Feedback</h4>
                            <div className="space-y-4">
                               <div><label className="text-[10px] font-black text-slate-400 uppercase mb-2 block tracking-widest">Class Teacher's Comments</label><textarea rows={4} value={teacherComments} onChange={(e) => setTeacherComments(e.target.value)} className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-indigo-400 focus:bg-white transition-all text-sm font-medium" placeholder="Enter comments about student progress..." /></div>
                               <div><label className="text-[10px] font-black text-slate-400 uppercase mb-2 block tracking-widest">Template Preset</label><div className="grid grid-cols-2 gap-2"><button onClick={() => setTeacherComments("Consistent performance across all subjects. Well done.")} className="px-3 py-2 bg-slate-50 rounded-xl text-[10px] font-bold text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">Standard Pass</button><button onClick={() => setTeacherComments("Exceptional effort and high level of participation in class discussions.")} className="px-3 py-2 bg-slate-50 rounded-xl text-[10px] font-bold text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">Top Achiever</button></div></div>
                            </div>
                         </div>
                         <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-2xl"><h4 className="text-sm font-black mb-6 flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-indigo-400" /> Governance & Security</h4><div className="space-y-4"><div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10"><CheckCircle2 className="w-5 h-5 text-emerald-400" /><p className="text-[11px] font-bold text-slate-300">Grade data locked for current term cycle.</p></div><p className="text-[10px] text-slate-500 font-medium leading-relaxed italic">Once exported, report cards are digitally signed and timestamped. Any subsequent grade changes will require a formal audit trail.</p></div></div>
                      </div>
                   </div>
                </div>
              ) : (
                <div className="h-[600px] bg-slate-100/50 rounded-[3rem] border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-20 text-center animate-in zoom-in-95">
                   <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mb-6 shadow-sm"><FileText className="w-8 h-8 text-slate-300" /></div>
                   <h3 className="text-2xl font-black text-slate-800 mb-2">Select a Student to begin building</h3>
                   <p className="text-slate-400 max-w-xs text-sm font-medium">Aggregate assessment data, add professional commentary, and generate branded term reports.</p>
                </div>
              )}
           </div>
        </div>
      ) : activeSubTab === 'config' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-10 rounded-[3rem] shadow-3xl border border-slate-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5"><PieChart className="w-40 h-40" /></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-10"><div><h3 className="text-2xl font-black text-slate-900 mb-1">Custom Weighting Engine</h3><p className="text-sm text-slate-400 font-bold uppercase tracking-widest">Define Assessment Impact</p></div><div className={`px-4 py-2 rounded-2xl text-xs font-black border-2 ${totalWeight === 100 ? 'bg-emerald-50 border-emerald-100 text-emerald-600' : 'bg-rose-50 border-rose-100 text-rose-600 animate-pulse'}`}>{totalWeight}% TOTAL</div></div>
                <div className="space-y-12 mb-12">
                  {[
                    { key: 'homework', label: 'Homework & Assignments', color: 'bg-indigo-500' },
                    { key: 'quizzes', label: 'Quizzes & Short Tests', color: 'bg-amber-500' },
                    { key: 'exams', label: 'Final Examinations', color: 'bg-rose-500' }
                  ].map((item) => (
                    <div key={item.key} className="space-y-4">
                      <div className="flex items-center justify-between"><label className="text-sm font-black text-slate-700 uppercase tracking-widest">{item.label}</label><span className="text-lg font-black text-slate-900">{weights[item.key as keyof typeof weights]}%</span></div>
                      <div className="relative h-4 bg-slate-100 rounded-full overflow-hidden flex items-center group cursor-pointer"><input type="range" min="0" max="100" value={weights[item.key as keyof typeof weights]} onChange={(e) => setWeights({...weights, [item.key]: Number(e.target.value)})} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20" /><div className={`h-full ${item.color} transition-all duration-300 z-10`} style={{ width: `${weights[item.key as keyof typeof weights]}%` }} /></div>
                    </div>
                  ))}
                </div>
                {totalWeight !== 100 && (<div className="flex items-center gap-3 p-4 bg-rose-50 text-rose-600 rounded-2xl border border-rose-100 mb-8"><AlertCircle className="w-5 h-5" /><p className="text-xs font-black uppercase tracking-widest">Weights must total exactly 100% for valid calculation.</p></div>)}
                <button onClick={handleSaveConfig} disabled={totalWeight !== 100 || isSaving} className={`w-full py-5 rounded-3xl font-black text-lg transition-all shadow-xl flex items-center justify-center gap-3 ${totalWeight === 100 ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}>{isSaving ? <Loader2 className="w-6 h-6 animate-spin" /> : <Save className="w-6 h-6" />} Apply Academic Settings</button>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-3xl h-full border border-slate-800">
               <h3 className="text-xl font-black mb-8 flex items-center gap-4"><Scale className="w-8 h-8 text-indigo-400" /> Grading Scale</h3>
               <div className="space-y-4">
                 {[
                   { id: 'Percentage', label: 'Standard Numeric', desc: '0 - 100% Scale', icon: Percent },
                   { id: 'GPA_4', label: 'GPA 4.0 Scale', desc: 'North American Standard', icon: TrendingUp },
                   { id: 'Letter_Grade', label: 'Letter Grades', desc: 'A - F Qualitative Scale', icon: BookOpen }
                 ].map((scale) => (
                   <button key={scale.id} onClick={() => setActiveScale(scale.id as GradingScale)} className={`w-full p-6 rounded-[2rem] border-2 transition-all text-left flex items-center gap-5 group ${activeScale === scale.id ? 'bg-indigo-600 border-indigo-500 shadow-xl' : 'bg-white/5 border-white/10 hover:border-white/20'}`}><div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${activeScale === scale.id ? 'bg-white text-indigo-600' : 'bg-white/10 text-white group-hover:bg-white/20'}`}><scale.icon className="w-6 h-6" /></div><div><p className="font-black text-sm">{scale.label}</p><p className="text-[10px] font-bold text-slate-400 group-hover:text-indigo-200 transition-colors uppercase tracking-widest">{scale.desc}</p></div></button>
                 ))}
               </div>
            </div>
          </div>
        </div>
      ) : activeSubTab === 'assessments' ? (
        <div className="space-y-8">
           {enteringScoresFor ? (
             <div className="bg-white rounded-[3rem] shadow-3xl border border-slate-100 overflow-hidden animate-in slide-in-from-right-4">
                <div className="p-10 border-b flex items-center justify-between bg-slate-50/40">
                   <div className="flex items-center gap-4">
                      <button onClick={() => setEnteringScoresFor(null)} className="p-3 bg-white border rounded-xl text-slate-400 hover:text-indigo-600 shadow-sm"><ChevronLeft size={20}/></button>
                      <div>
                        <h3 className="text-2xl font-black text-slate-900">Score Entry: {enteringScoresFor.name}</h3>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Max Score: {enteringScoresFor.maxScore} pts</p>
                      </div>
                   </div>
                   <button onClick={saveScores} disabled={isSaving} className="px-8 py-4 bg-indigo-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-xl flex items-center gap-2">
                     {isSaving ? <Loader2 className="animate-spin w-4 h-4" /> : <Save size={16}/>} Save All Scores
                   </button>
                </div>
                <div className="overflow-x-auto">
                   <table className="w-full text-left">
                     <thead>
                        <tr className="bg-white text-[10px] font-black text-slate-300 uppercase tracking-widest border-b">
                           <th className="px-10 py-6">Student Entity</th>
                           <th className="px-10 py-6">Identity</th>
                           <th className="px-10 py-6 text-right">Raw Score / {enteringScoresFor.maxScore}</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-100">
                        {students.map(s => (
                          <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                            <td className="px-10 py-8">
                               <div className="flex items-center gap-4">
                                  <div className="w-10 h-10 bg-white border-2 border-slate-100 rounded-xl flex items-center justify-center font-black text-slate-800">{s.name[0]}</div>
                                  <p className="font-black text-slate-900 text-sm">{s.name}</p>
                               </div>
                            </td>
                            <td className="px-10 py-8 font-mono text-xs text-slate-400">{s.id}</td>
                            <td className="px-10 py-8 text-right">
                               <input 
                                 type="number" 
                                 max={enteringScoresFor.maxScore} 
                                 value={tempScores[s.id] || 0}
                                 onChange={(e) => setTempScores({...tempScores, [s.id]: Number(e.target.value)})}
                                 className="w-24 px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl outline-none focus:border-indigo-600 focus:bg-white text-right font-black text-slate-800" 
                               />
                            </td>
                          </tr>
                        ))}
                     </tbody>
                   </table>
                </div>
             </div>
           ) : (
             <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-slate-100">
                  <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3"><Plus className="w-6 h-6 text-indigo-500" /> New Evaluation</h3>
                  <form onSubmit={(e) => { e.preventDefault(); onAction('3.3'); }} className="space-y-4">
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Evaluation Name</label>
                      <input type="text" required className="w-full p-4 rounded-xl border border-slate-200 bg-slate-50 font-bold outline-none" placeholder="e.g. Unit 4 Quiz" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Type</label>
                        <select className="w-full p-4 rounded-xl border border-slate-200 bg-slate-50 font-bold outline-none text-xs"><option value="Formative">Formative</option><option value="Summative">Summative</option></select>
                      </div>
                      <div>
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Category</label>
                        <select className="w-full p-4 rounded-xl border border-slate-200 bg-slate-50 font-bold outline-none text-xs"><option value="Homework">Homework</option><option value="Quiz">Quiz</option><option value="Exam">Exam</option></select>
                      </div>
                    </div>
                    <button type="submit" className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black shadow-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-2">Create Assessment Log</button>
                  </form>
                </div>
              </div>
              <div className="lg:col-span-3 space-y-6">
                <div className="bg-white rounded-[3rem] shadow-3xl border border-slate-100 overflow-hidden">
                  <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/40">
                    <h3 className="text-xl font-black text-slate-900">Continuous Assessment Log</h3>
                    <div className="flex gap-2">
                      <button className="p-3 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-indigo-600 transition-colors shadow-sm"><Filter className="w-5 h-5"/></button>
                      <button className="p-3 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-indigo-600 transition-colors shadow-sm"><Download className="w-5 h-5"/></button>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-white text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] border-b">
                          <th className="px-8 py-6">Evaluation Details</th>
                          <th className="px-8 py-6">Timeline</th>
                          <th className="px-8 py-6 text-center">Stake</th>
                          <th className="px-8 py-6 text-center">Max Score</th>
                          <th className="px-8 py-6 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {assessments.map((as) => (
                          <tr key={as.id} className="group hover:bg-slate-50 transition-all">
                            <td className="px-8 py-8">
                              <div>
                                <p className="font-black text-slate-900 text-sm">{as.name}</p>
                                <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-lg uppercase tracking-widest">{as.category} Log</span>
                              </div>
                            </td>
                            <td className="px-8 py-8"><p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{new Date(as.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p></td>
                            <td className="px-8 py-8 text-center"><span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${as.type === 'Summative' ? 'bg-rose-50 text-rose-600 border border-rose-100' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'}`}>{as.type}</span></td>
                            <td className="px-8 py-8 text-center"><div className="flex flex-col items-center"><span className="text-xs font-black text-slate-800">{as.maxScore} pts</span><p className="text-[9px] font-black text-slate-400 uppercase mt-1">Class Avg: 84%</p></div></td>
                            <td className="px-8 py-8 text-right">
                              <button 
                                onClick={() => handleEnterScores(as)}
                                className="px-4 py-2 bg-white border border-slate-200 text-slate-800 rounded-xl text-[10px] font-black uppercase hover:bg-slate-900 hover:text-white transition-all shadow-sm"
                              >
                                Enter Scores
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
           )}
        </div>
      ) : (
        <div className="bg-white rounded-[3rem] shadow-3xl border border-slate-100 overflow-hidden">
           <div className="p-10 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8 bg-slate-50/40">
             <div className="flex items-center gap-6">
                <div className="relative">
                   <div className="w-16 h-16 bg-white rounded-3xl border-2 border-slate-200 flex items-center justify-center text-indigo-600 shadow-sm"><BookOpen className="w-8 h-8" /></div>
                   <div className="absolute -bottom-2 -right-2 bg-indigo-600 text-white p-1.5 rounded-xl border-4 border-slate-50 shadow-lg"><Settings className="w-3 h-3" /></div>
                </div>
                <div><h3 className="text-2xl font-black text-slate-900">Term Weighted Summary</h3><div className="flex items-center gap-2 mt-1"><span className="text-[10px] font-black text-indigo-600 uppercase bg-indigo-50 px-2 py-0.5 rounded-lg tracking-widest">Calculated on {activeScale}</span><span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">• 1ST TERM 2024</span></div></div>
             </div>
             <div className="relative w-full md:w-80"><Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" /><input type="text" placeholder="Filter student list..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-6 py-4 rounded-2xl border-none bg-white font-bold text-slate-800 shadow-sm outline-none" /></div>
           </div>
           <div className="overflow-x-auto">
             <table className="w-full text-left">
               <thead><tr className="bg-white text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] border-b"><th className="px-10 py-8">Student Academic Record</th><th className="px-10 py-8 text-center">Formative ({weights.homework}%)</th><th className="px-10 py-8 text-center">Summative ({weights.exams}%)</th><th className="px-10 py-8 text-right">Weighted Final</th></tr></thead>
               <tbody className="divide-y divide-slate-100">
                 {filteredStudents.map((student) => {
                   const mathExam = student.academicHistory.find(h => h.subject === 'Mathematics' && h.type === 'Exam')?.grade || 0;
                   const homeworkAvg = 88; const quizAvg = 91; 
                   const weightedScore = Math.round((homeworkAvg * weights.homework / 100) + (quizAvg * weights.quizzes / 100) + (mathExam * weights.exams / 100));
                   return (
                     <tr key={student.id} className="group hover:bg-slate-50 transition-all">
                       <td className="px-10 py-10"><div className="flex items-center gap-5"><div className="w-14 h-14 rounded-2xl bg-white border-2 border-slate-100 flex items-center justify-center font-black text-xl text-slate-800 shadow-sm">{student.name[0]}</div><div><p className="font-black text-slate-900 leading-none mb-2">{student.name}</p><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{student.id.split('-').pop()} • {student.grade}</p></div></div></td>
                       <td className="px-10 py-10 text-center"><div className="inline-block px-4 py-2 bg-slate-100 rounded-xl font-bold text-slate-600 text-sm">{homeworkAvg}%</div></td>
                       <td className="px-10 py-10 text-center"><div className="inline-block px-4 py-2 bg-slate-100 rounded-xl font-bold text-slate-600 text-sm">{mathExam}%</div></td>
                       <td className="px-10 py-10 text-right"><div className="flex flex-col items-end"><div className="text-3xl font-black text-indigo-600 mb-1">{convertScore(weightedScore, activeScale)}</div><div className={`px-2 py-0.5 rounded-lg text-[9px] font-black uppercase ${weightedScore >= 90 ? 'bg-emerald-50 text-emerald-600' : 'bg-indigo-50 text-indigo-600'}`}>Weighted Pass</div></div></td>
                     </tr>
                   );
                 })}
               </tbody>
             </table>
           </div>
           <div className="p-10 bg-slate-50 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6"><div className="flex items-center gap-4 text-slate-400"><Calculator className="w-6 h-6 text-indigo-500" /><p className="text-xs font-bold max-w-sm italic">Calculations are strictly bound to configured weights. Grades committed to transcripts are formal records.</p></div><button onClick={() => { setIsSaving(true); setTimeout(() => { setIsSaving(false); onAction('9.1'); }, 1500); }} disabled={isSaving} className="px-10 py-5 bg-slate-900 text-white rounded-[2rem] font-black text-lg shadow-2xl hover:bg-black hover:-translate-y-1 transition-all flex items-center gap-3">
             {isSaving ? <Loader2 className="w-6 h-6 animate-spin" /> : <ChevronDown className="w-6 h-6" />} Commit Grades to Transcript
           </button></div>
        </div>
      )}

      {/* Print Preview Modal */}
      {showPrintPreview && selectedReportStudent && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
           <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setShowPrintPreview(false)}></div>
           <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[3rem] shadow-3xl overflow-hidden relative z-10 flex flex-col animate-in zoom-in-95 duration-300">
              <div className="p-8 bg-slate-50 border-b flex items-center justify-between">
                 <h4 className="text-xl font-black text-slate-900">Print Preview: Official Report Card</h4>
                 <div className="flex gap-2">
                    <button onClick={() => window.print()} className="px-6 py-3 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-indigo-100"><Printer size={16}/> Print Now</button>
                    <button onClick={() => setShowPrintPreview(false)} className="p-3 bg-white border rounded-xl text-slate-400 hover:text-rose-500 transition-colors"><X size={20}/></button>
                 </div>
              </div>
              <div className="flex-1 overflow-y-auto p-12 bg-slate-200/20">
                 <div className="bg-white p-16 shadow-2xl border border-slate-100 max-w-[210mm] mx-auto min-h-[297mm] flex flex-col">
                    <div className="border-b-8 border-indigo-600 pb-10 mb-12 flex items-center justify-between">
                       <div className="flex items-center gap-6">
                          <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center text-white font-black text-3xl">E</div>
                          <div>
                             <h1 className="text-3xl font-black text-slate-900 tracking-tighter">EDUSTREAM PRO</h1>
                             <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mt-1">Institutional Academic Transcript</p>
                          </div>
                       </div>
                       <div className="text-right">
                          <h2 className="text-lg font-black text-slate-800">1ST TERM REPORT</h2>
                          <p className="text-xs font-bold text-slate-400 uppercase">Batch #SMS-2024-TR-001</p>
                       </div>
                    </div>

                    <div className="grid grid-cols-2 gap-12 mb-16 pb-8 border-b border-slate-100">
                       <div className="space-y-4">
                          <div className="flex items-center gap-4">
                             <div className="w-12 h-12 bg-slate-50 border rounded-2xl flex items-center justify-center"><UserIcon size={24} className="text-slate-300"/></div>
                             <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1">Student Entity</p>
                                <p className="text-xl font-black text-slate-900 uppercase">{selectedReportStudent.name}</p>
                             </div>
                          </div>
                          <div>
                             <p className="text-[10px] font-black text-slate-400 uppercase">Student Identification</p>
                             <p className="text-sm font-mono font-bold text-indigo-600">{selectedReportStudent.id}</p>
                          </div>
                       </div>
                       <div className="text-right space-y-4">
                          <div>
                             <p className="text-[10px] font-black text-slate-400 uppercase">Grade / Cohort</p>
                             <p className="text-xl font-black text-slate-900">{selectedReportStudent.grade}</p>
                          </div>
                          <div>
                             <p className="text-[10px] font-black text-slate-400 uppercase">Assessment Cycle</p>
                             <p className="text-sm font-bold text-slate-900">1st Term 2024 (Spring Cycle)</p>
                          </div>
                       </div>
                    </div>

                    <div className="flex-1">
                       <table className="w-full mb-12">
                          <thead>
                             <tr className="bg-slate-50 text-[11px] font-black text-slate-400 uppercase tracking-widest border-b-2 border-slate-100">
                                <th className="px-6 py-4 text-left">Academic Discipline</th>
                                <th className="px-6 py-4 text-center">Continuous Avg</th>
                                <th className="px-6 py-4 text-right">Weighted Grade</th>
                             </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-50">
                             {selectedReportStudent.academicHistory.map((h, i) => (
                                <tr key={i} className="group">
                                   <td className="px-6 py-5 text-sm font-black text-slate-800 uppercase tracking-tight">{h.subject}</td>
                                   <td className="px-6 py-5 text-sm font-bold text-center text-slate-600">{h.grade}%</td>
                                   <td className="px-6 py-5 text-sm font-black text-right text-indigo-700">{convertScore(h.grade, 'Letter_Grade')}</td>
                                </tr>
                             ))}
                          </tbody>
                       </table>

                       <div className="p-8 bg-indigo-50/30 rounded-3xl border border-indigo-100 mb-12">
                          <h5 className="text-[11px] font-black text-indigo-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                             <MessageSquare size={14} /> Academic Faculty Review
                          </h5>
                          <p className="text-sm text-slate-700 font-medium leading-relaxed italic border-l-4 border-indigo-400 pl-6 py-2">
                             "{teacherComments}"
                          </p>
                       </div>
                    </div>

                    <div className="pt-20 flex items-center justify-between">
                       <div className="text-center w-48">
                          <div className="h-px bg-slate-300 w-full mb-3"></div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Registrar Signature</p>
                       </div>
                       <div className="flex flex-col items-center">
                          <div className="w-24 h-24 bg-indigo-50 rounded-full border-4 border-white shadow-xl flex items-center justify-center text-indigo-200">
                             <ShieldCheck size={48} />
                          </div>
                          <p className="text-[9px] font-black text-indigo-400 uppercase mt-4">OFFICIAL SEAL</p>
                       </div>
                       <div className="text-center w-48">
                          <div className="h-px bg-slate-300 w-full mb-3"></div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Principal Endorsement</p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Grading;
