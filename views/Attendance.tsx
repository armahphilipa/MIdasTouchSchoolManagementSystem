
import React, { useState, useMemo } from 'react';
import { Student, AttendanceStatus, SchoolNotification, LeaveRequest, RequestStatus, User, UserRole } from '../types';
import { INITIAL_LEAVE_REQUESTS } from '../mockData';
import { 
  CheckCircle2, 
  Clock, 
  XCircle, 
  AlertCircle, 
  Bell, 
  MessageSquare,
  Calendar,
  Send,
  Users,
  Search,
  Check,
  ChevronRight,
  Loader2,
  Filter,
  Smartphone,
  ShieldAlert,
  History,
  ClipboardList,
  Plane,
  X,
  FileText
} from 'lucide-react';

interface AttendanceProps {
  students: Student[];
  onAction: () => void;
  onAlertTriggered?: () => void;
  currentUser: User;
}

interface AttendanceSession {
  [studentId: string]: AttendanceStatus;
}

const Attendance: React.FC<AttendanceProps> = ({ students, onAction, onAlertTriggered, currentUser }) => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedClass, setSelectedClass] = useState('Math-A');
  const [activeSubView, setActiveSubView] = useState<'marking' | 'logs' | 'leave'>('marking');
  const [trackingMode, setTrackingMode] = useState<'class' | 'daily'>('class');
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>(INITIAL_LEAVE_REQUESTS);
  
  // Pre-fill marking based on approved leave requests
  const initialSession = useMemo(() => {
    return students.reduce((acc, s) => {
      const hasApprovedLeave = leaveRequests.some(lr => 
        lr.studentId === s.id && 
        lr.status === RequestStatus.APPROVED && 
        date >= lr.startDate && 
        date <= lr.endDate
      );
      return { ...acc, [s.id]: hasApprovedLeave ? AttendanceStatus.EXCUSED : AttendanceStatus.PRESENT };
    }, {} as AttendanceSession);
  }, [students, leaveRequests, date]);

  const [session, setSession] = useState<AttendanceSession>(initialSession);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [notificationLogs, setNotificationLogs] = useState<SchoolNotification[]>([]);

  // Leave Form State
  const [showLeaveForm, setShowLeaveForm] = useState(false);
  const [leaveFormData, setLeaveFormData] = useState({
    studentId: students[0]?.id || '',
    startDate: '',
    endDate: '',
    reason: ''
  });

  const statuses = [
    { label: 'Present', value: AttendanceStatus.PRESENT, icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50', activeBg: 'bg-emerald-500' },
    { label: 'Late', value: AttendanceStatus.LATE, icon: Clock, color: 'text-amber-500', bg: 'bg-amber-50', activeBg: 'bg-amber-500' },
    { label: 'Excused', value: AttendanceStatus.EXCUSED, icon: AlertCircle, color: 'text-indigo-500', bg: 'bg-indigo-50', activeBg: 'bg-indigo-500' },
    { label: 'Unexcused', value: AttendanceStatus.UNEXCUSED, icon: XCircle, color: 'text-rose-500', bg: 'bg-rose-50', activeBg: 'bg-rose-500' },
  ];

  const handleMark = (studentId: string, status: AttendanceStatus) => {
    setSession(prev => ({ ...prev, [studentId]: status }));
  };

  const handleFinalize = () => {
    setIsSubmitting(true);
    const unexcusedAbsences = students.filter(s => session[s.id] === AttendanceStatus.UNEXCUSED);
    
    setTimeout(() => {
      if (unexcusedAbsences.length > 0) {
        const newLogs: SchoolNotification[] = unexcusedAbsences.map(student => ({
          id: `NT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
          recipientId: student.parentId,
          studentId: student.id,
          studentName: student.name,
          message: `Alert: ${student.name} was marked UNEXCUSED for ${selectedClass} today (${date}).`,
          channel: 'PUSH',
          timestamp: new Date().toISOString(),
          status: 'DELIVERED'
        }));
        setNotificationLogs(prev => [...newLogs, ...prev]);
        if (onAlertTriggered) onAlertTriggered();
      }
      setIsSubmitting(false);
      onAction(); // Mark 2.1 complete
    }, 1500);
  };

  const handleLeaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const student = students.find(s => s.id === leaveFormData.studentId);
    const newRequest: LeaveRequest = {
      id: `LR-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
      studentId: leaveFormData.studentId,
      studentName: student?.name || 'Unknown',
      parentId: currentUser.id,
      startDate: leaveFormData.startDate,
      endDate: leaveFormData.endDate,
      reason: leaveFormData.reason,
      status: RequestStatus.PENDING,
      submittedAt: new Date().toISOString()
    };
    setLeaveRequests([newRequest, ...leaveRequests]);
    setShowLeaveForm(false);
    setLeaveFormData({ studentId: students[0]?.id || '', startDate: '', endDate: '', reason: '' });
  };

  const handleLeaveStatus = (id: string, status: RequestStatus) => {
    setLeaveRequests(prev => prev.map(lr => lr.id === id ? { ...lr, status } : lr));
    onAction(); // Trigger 2.3 completion
  };

  const stats = useMemo(() => {
    const values = Object.values(session);
    return {
      total: values.length,
      present: values.filter(v => v === AttendanceStatus.PRESENT).length,
      late: values.filter(v => v === AttendanceStatus.LATE).length,
      excused: values.filter(v => v === AttendanceStatus.EXCUSED).length,
      unexcused: values.filter(v => v === AttendanceStatus.UNEXCUSED).length,
    };
  }, [session]);

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isStaff = currentUser.role === UserRole.ADMIN || currentUser.role === UserRole.TEACHER;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Sub-Navigation */}
      <div className="flex p-1.5 bg-slate-200/50 backdrop-blur-md rounded-2xl w-fit border border-slate-200 shadow-sm overflow-x-auto">
        <button 
          onClick={() => setActiveSubView('marking')}
          className={`px-6 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${activeSubView === 'marking' ? 'bg-white shadow-md text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Mark Attendance
        </button>
        <button 
          onClick={() => setActiveSubView('leave')}
          className={`px-6 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${activeSubView === 'leave' ? 'bg-white shadow-md text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Leave Management
          {leaveRequests.filter(r => r.status === RequestStatus.PENDING).length > 0 && isStaff && (
            <span className="ml-2 px-2 py-0.5 bg-amber-500 text-white rounded-lg text-[9px] font-black">{leaveRequests.filter(r => r.status === RequestStatus.PENDING).length}</span>
          )}
        </button>
        <button 
          onClick={() => setActiveSubView('logs')}
          className={`px-6 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${activeSubView === 'logs' ? 'bg-white shadow-md text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Alert Audit Log 
        </button>
      </div>

      {activeSubView === 'marking' && (
        <>
          {/* Header & Stats ... (Similar to previous version but responsive) */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-indigo-600 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-indigo-200">
                <Calendar className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Attendance Manager</h2>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{date}</span>
                  <span className="text-xs font-black text-indigo-600 uppercase tracking-widest">{selectedClass} Session</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
               <div className="text-right">
                  <p className="text-xs font-black text-slate-900">{stats.total} Expected</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Live Registry</p>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {statuses.map(status => (
              <div key={status.value} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
                <div className={`w-10 h-10 rounded-2xl ${status.bg} ${status.color} flex items-center justify-center`}>
                  <status.icon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xl font-black text-slate-800">{Object.values(session).filter(v => v === status.value).length}</span>
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{status.label}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-[3rem] shadow-3xl border border-slate-100 overflow-hidden">
             {/* Marking Table ... (Same as before) */}
             <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6 bg-slate-50/40">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search student..." 
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-6 py-4 rounded-2xl bg-white border-none outline-none font-bold text-slate-800 shadow-sm"
                />
              </div>
              <input type="date" value={date} onChange={e => setDate(e.target.value)} className="px-5 py-3 rounded-xl border border-slate-200 outline-none font-black text-sm" />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <tbody className="divide-y divide-slate-100">
                  {filteredStudents.map((student) => (
                    <tr key={student.id} className="group hover:bg-slate-50 transition-colors">
                      <td className="px-10 py-8">
                        <div className="flex items-center gap-5">
                          <div className="w-12 h-12 rounded-2xl bg-white border-2 border-slate-100 flex items-center justify-center font-black text-slate-800">{student.name[0]}</div>
                          <div>
                            <p className="font-black text-slate-900 text-sm leading-none mb-1">{student.name}</p>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{student.grade}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-8">
                        <div className="flex items-center justify-center gap-2">
                          {statuses.map((status) => (
                            <button
                              key={status.value}
                              onClick={() => handleMark(student.id, status.value)}
                              className={`p-2 rounded-xl transition-all border-2 ${session[student.id] === status.value ? `${status.activeBg} text-white border-transparent` : 'bg-white text-slate-300 border-slate-100'}`}
                            >
                              <status.icon className="w-5 h-5" />
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="p-10 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button onClick={handleFinalize} disabled={isSubmitting} className="px-10 py-5 bg-indigo-600 text-white rounded-3xl font-black shadow-xl flex items-center gap-3">
                {isSubmitting ? <Loader2 className="animate-spin w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />} Finalize registry
              </button>
            </div>
          </div>
        </>
      )}

      {activeSubView === 'leave' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Action Panel */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-slate-100">
               <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3">
                 <Plane className="w-6 h-6 text-indigo-500" /> 
                 {currentUser.role === UserRole.PARENT ? 'Request Leave' : 'Leave Policy'}
               </h3>
               
               {currentUser.role === UserRole.PARENT ? (
                 <form onSubmit={handleLeaveSubmit} className="space-y-4">
                    <div>
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Student</label>
                       <select 
                         value={leaveFormData.studentId}
                         onChange={e => setLeaveFormData({...leaveFormData, studentId: e.target.value})}
                         className="w-full p-4 rounded-xl border border-slate-200 bg-slate-50 font-bold outline-none"
                       >
                         {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                       </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div>
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">From</label>
                          <input 
                            type="date" 
                            required
                            value={leaveFormData.startDate}
                            onChange={e => setLeaveFormData({...leaveFormData, startDate: e.target.value})}
                            className="w-full p-4 rounded-xl border border-slate-200 bg-slate-50 font-bold outline-none text-xs"
                          />
                       </div>
                       <div>
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">To</label>
                          <input 
                            type="date" 
                            required
                            value={leaveFormData.endDate}
                            onChange={e => setLeaveFormData({...leaveFormData, endDate: e.target.value})}
                            className="w-full p-4 rounded-xl border border-slate-200 bg-slate-50 font-bold outline-none text-xs"
                          />
                       </div>
                    </div>
                    <div>
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Reason for absence</label>
                       <textarea 
                         required
                         rows={3}
                         value={leaveFormData.reason}
                         onChange={e => setLeaveFormData({...leaveFormData, reason: e.target.value})}
                         className="w-full p-4 rounded-xl border border-slate-200 bg-slate-50 font-bold outline-none text-sm"
                         placeholder="Explain the reason for leave..."
                       />
                    </div>
                    <button type="submit" className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black shadow-lg shadow-indigo-100 flex items-center justify-center gap-2">
                      <Send className="w-4 h-4" /> Submit Request
                    </button>
                 </form>
               ) : (
                 <div className="space-y-4">
                    <p className="text-xs text-slate-500 font-medium leading-relaxed italic">Approved leave requests automatically flag students as "EXCUSED" on the registry for the specified dates.</p>
                    <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl">
                       <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-1">Pending Review</p>
                       <p className="text-2xl font-black text-indigo-900">{leaveRequests.filter(r => r.status === RequestStatus.PENDING).length}</p>
                    </div>
                 </div>
               )}
            </div>
          </div>

          {/* Requests Board */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Active Leave History</h3>
            <div className="space-y-4">
              {leaveRequests.length > 0 ? leaveRequests.map((lr) => (
                <div key={lr.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row items-center gap-6 group hover:shadow-lg transition-all">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex flex-col items-center justify-center shrink-0 border border-slate-100 group-hover:bg-indigo-50 transition-colors">
                     <span className="text-[8px] font-black text-slate-400 uppercase leading-none mb-1">{new Date(lr.startDate).toLocaleString('default', { month: 'short' })}</span>
                     <span className="text-xl font-black text-slate-800 leading-none">{new Date(lr.startDate).getDate()}</span>
                  </div>
                  
                  <div className="flex-1 text-center md:text-left">
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-1">
                      <h4 className="font-black text-slate-900">{lr.studentName}</h4>
                      <span className={`text-[9px] font-black px-2 py-0.5 rounded-lg uppercase tracking-widest ${lr.status === RequestStatus.APPROVED ? 'bg-emerald-100 text-emerald-700' : lr.status === RequestStatus.REJECTED ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
                        {lr.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 font-black uppercase tracking-tighter mb-2">{lr.startDate} to {lr.endDate}</p>
                    <p className="text-sm text-slate-600 font-medium leading-relaxed italic line-clamp-2">"{lr.reason}"</p>
                  </div>

                  {isStaff && lr.status === RequestStatus.PENDING ? (
                    <div className="flex gap-2 shrink-0">
                      <button 
                        onClick={() => handleLeaveStatus(lr.id, RequestStatus.APPROVED)}
                        className="p-3 bg-white border border-slate-200 text-emerald-600 rounded-xl hover:bg-emerald-600 hover:text-white transition-all shadow-sm"
                      >
                        <Check className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => handleLeaveStatus(lr.id, RequestStatus.REJECTED)}
                        className="p-3 bg-white border border-slate-200 text-rose-600 rounded-xl hover:bg-rose-600 hover:text-white transition-all shadow-sm"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <div className="p-3 text-slate-300">
                      <FileText className="w-5 h-5" />
                    </div>
                  )}
                </div>
              )) : (
                <div className="text-center py-20 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
                  <p className="font-bold text-slate-400 uppercase tracking-widest">No active leave requests</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeSubView === 'logs' && (
        <div className="bg-white p-10 rounded-[3rem] shadow-3xl border border-slate-100">
          <h3 className="text-2xl font-black text-slate-900 mb-6">Parent Notification Audit Log</h3>
          <div className="space-y-4">
            {notificationLogs.map(log => (
               <div key={log.id} className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-lg"><Bell className="w-5 h-5"/></div>
                  <div>
                    <p className="text-sm font-black text-slate-800">Alert delivered to Guardian of {log.studentName}</p>
                    <p className="text-xs text-slate-400 font-medium">{log.message}</p>
                  </div>
               </div>
            ))}
            {notificationLogs.length === 0 && <p className="text-center py-10 text-slate-400 font-bold uppercase tracking-widest">Registry not yet finalized today.</p>}
          </div>
        </div>
      )}
    </div>
  );
};

export default Attendance;
