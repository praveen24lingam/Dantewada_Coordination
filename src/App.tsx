import React, { useState, useEffect } from 'react';
import { 
  Activity, AlertTriangle, BarChart3, Database, FileText, LayoutDashboard, 
  MapPin, Network, ShieldCheck, ShieldAlert, Users, Wifi, WifiOff, Clock, 
  ArrowUpRight, CheckCircle2, AlertCircle, Layout, MousePointer2, Zap, 
  TrendingUp, Search, Bell, Menu, ChevronLeft, ChevronRight, MoreVertical, 
  Settings, HelpCircle, LogOut, Plus, Filter, Download, Calendar, Info
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  Legend, LineChart, Line, AreaChart, Area
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_METRICS, MOCK_WORKERS, MOCK_PATIENTS, MOCK_ESCALATIONS, BLOCKS } from './constants';
import { DistrictMetric, Escalation, HealthWorker, PatientRecord } from './types';

// --- Shared Components ---

const StatusBadge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    active: "bg-emerald-50 text-emerald-700 border-emerald-100",
    warning: "bg-amber-50 text-amber-700 border-amber-100",
    critical: "bg-rose-50 text-rose-700 border-rose-100 pulse-alert",
    offline: "bg-slate-100 text-slate-600 border-slate-200",
  };
  const normalizedStatus = status.toLowerCase();
  const style = styles[normalizedStatus] || styles.active;
  return (
    <span className={`status-badge border ${style}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${
        normalizedStatus === 'active' ? 'bg-emerald-500' :
        normalizedStatus === 'warning' ? 'bg-amber-500' :
        normalizedStatus === 'critical' ? 'bg-rose-500' : 'bg-slate-400'
      }`} />
      {status}
    </span>
  );
};

const MetricCard = ({ title, value, trend, icon: Icon, color }: any) => (
  <motion.div whileHover={{ y: -4 }} className="saas-card p-6">
    <div className="flex items-start justify-between mb-4">
      <div className={`p-2.5 rounded-xl ${color} bg-opacity-10`}>
        <Icon className={`w-5 h-5 ${color.replace('bg-', 'text-')}`} />
      </div>
      {trend && (
        <div className={`flex items-center gap-1 text-xs font-medium ${trend > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
          {trend > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingUp className="w-3 h-3 rotate-180" />}
          {Math.abs(trend)}%
        </div>
      )}
    </div>
    <p className="text-sm font-medium text-text-muted mb-1">{title}</p>
    <h3 className="text-2xl font-bold text-text-main tracking-tight">{value}</h3>
  </motion.div>
);

const Skeleton = ({ className, ...props }: { className?: string, [key: string]: any }) => (
  <div className={`bg-gray-100 animate-pulse rounded-md ${className}`} {...props} />
);

const SidebarItem = ({ icon: Icon, label, active, onClick, collapsed, badge }: any) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative ${
      active ? 'bg-emerald-50 text-emerald-700 font-semibold' : 'text-text-muted hover:bg-gray-50 hover:text-text-main'
    }`}
  >
    <Icon className={`w-5 h-5 shrink-0 ${active ? 'text-emerald-600' : 'group-hover:text-text-main'}`} />
    {!collapsed && <motion.span initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-sm">{label}</motion.span>}
    {badge && !collapsed && <span className="ml-auto bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{badge}</span>}
    {collapsed && active && <div className="absolute left-0 w-1 h-6 bg-emerald-500 rounded-r-full" />}
  </button>
);

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'field' | 'escalations' | 'audit' | 'objections' | 'engineering' | 'fmea' | 'architecture' | 'ux' | 'briefing'>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [activeTab]);

  return (
    <div className="min-h-screen flex bg-surface-bg">
      <motion.aside animate={{ width: sidebarCollapsed ? 80 : 260 }} className="bg-white border-r border-border-subtle flex flex-col sticky top-0 h-screen z-50">
        <div className="p-6 flex items-center justify-between">
          {!sidebarCollapsed && (
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-200">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight">DRHMS</span>
            </div>
          )}
          <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)} className="p-1.5 rounded-lg hover:bg-gray-100 text-text-muted">
            {sidebarCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
        </div>
        <nav className="flex-1 px-4 space-y-1 overflow-y-auto py-4">
          <SidebarItem icon={LayoutDashboard} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} collapsed={sidebarCollapsed} />
          <SidebarItem icon={Network} label="Field Ops" active={activeTab === 'field'} onClick={() => setActiveTab('field')} collapsed={sidebarCollapsed} />
          <SidebarItem icon={AlertTriangle} label="Escalations" active={activeTab === 'escalations'} onClick={() => setActiveTab('escalations')} collapsed={sidebarCollapsed} badge={MOCK_ESCALATIONS.length} />
          <SidebarItem icon={Database} label="Infrastructure" active={activeTab === 'audit'} onClick={() => setActiveTab('audit')} collapsed={sidebarCollapsed} />
          <div className="pt-6 pb-2">
            {!sidebarCollapsed && <p className="px-3 text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2">Technical</p>}
            <SidebarItem icon={Layout} label="UX System" active={activeTab === 'ux'} onClick={() => setActiveTab('ux')} collapsed={sidebarCollapsed} />
            <SidebarItem icon={Network} label="Architecture" active={activeTab === 'architecture'} onClick={() => setActiveTab('architecture')} collapsed={sidebarCollapsed} />
            <SidebarItem icon={Database} label="Engineering" active={activeTab === 'engineering'} onClick={() => setActiveTab('engineering')} collapsed={sidebarCollapsed} />
            <SidebarItem icon={Activity} label="Stress Test" active={activeTab === 'fmea'} onClick={() => setActiveTab('fmea')} collapsed={sidebarCollapsed} />
            <SidebarItem icon={ShieldAlert} label="Audit Objections" active={activeTab === 'objections'} onClick={() => setActiveTab('objections')} collapsed={sidebarCollapsed} />
            <SidebarItem icon={FileText} label="Project Briefing" active={activeTab === 'briefing'} onClick={() => setActiveTab('briefing')} collapsed={sidebarCollapsed} />
          </div>
        </nav>
        <div className="p-4 border-t border-border-subtle">
          <SidebarItem icon={HelpCircle} label="Support" collapsed={sidebarCollapsed} />
          <SidebarItem icon={LogOut} label="Logout" collapsed={sidebarCollapsed} />
        </div>
      </motion.aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="saas-header">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative max-w-md w-full hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input type="text" placeholder="Search..." className="w-full bg-gray-50 border border-border-subtle rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border ${isOnline ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-rose-50 text-rose-700 border-rose-100'}`}>
              {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
              {isOnline ? 'Synced' : 'Offline'}
            </div>
            <button className="p-2 rounded-xl hover:bg-gray-100 text-text-muted relative">
              <Bell className="w-5 h-5" /><span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
            </button>
            <div className="h-8 w-[1px] bg-border-subtle mx-2" />
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold">Dr. Sarah Chen</p>
                <p className="text-xs text-text-muted">Chief Medical Officer</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold border border-emerald-200">SC</div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
              {isLoading ? (
                <div className="space-y-8">
                  <div className="flex justify-between items-center"><Skeleton className="h-10 w-48" /><Skeleton className="h-10 w-32" /></div>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">{[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 w-full" />)}</div>
                  <Skeleton className="h-[400px] w-full" />
                </div>
              ) : (
                <>
                  {activeTab === 'dashboard' && <DashboardView />}
                  {activeTab === 'field' && <FieldView />}
                  {activeTab === 'escalations' && <EscalationView />}
                  {activeTab === 'audit' && <AuditView />}
                  {activeTab === 'objections' && <ObjectionsView />}
                  {activeTab === 'engineering' && <EngineeringView />}
                  {activeTab === 'fmea' && <FMEAView />}
                  {activeTab === 'architecture' && <ArchitectureView />}
                  {activeTab === 'ux' && <UXView />}
                  {activeTab === 'briefing' && <BriefingView />}
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

// --- Views ---

function DashboardView() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div><h1 className="text-3xl font-bold tracking-tight">District Overview</h1><p className="text-text-muted mt-1">Real-time health metrics across 12 blocks.</p></div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-border-subtle rounded-xl text-sm font-medium hover:bg-gray-50"><Calendar className="w-4 h-4" />Last 30 Days</button>
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 shadow-lg shadow-emerald-200"><Plus className="w-4 h-4" />New Report</button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard title="Total Patients" value="12,482" trend={12.5} icon={Users} color="bg-emerald-500" />
        <MetricCard title="Active Field Workers" value="482" trend={-2.4} icon={Network} color="bg-blue-500" />
        <MetricCard title="High Risk Cases" value="124" trend={8.1} icon={AlertTriangle} color="bg-rose-500" />
        <MetricCard title="Sync Health" value="98.2%" trend={0.5} icon={Activity} color="bg-amber-500" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 saas-card p-6">
          <div className="flex items-center justify-between mb-6"><h3 className="font-bold text-lg">Patient Growth & Engagement</h3></div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_METRICS}>
                <defs>
                  <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10B981" stopOpacity={0.1}/><stop offset="95%" stopColor="#10B981" stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis dataKey="block" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9CA3AF' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9CA3AF' }} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                <Area type="monotone" dataKey="ancRegistration" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorNew)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="saas-card p-6">
          <h3 className="font-bold text-lg mb-6">Critical Alerts</h3>
          <div className="space-y-4">
            {MOCK_ESCALATIONS.slice(0, 5).map((esc) => (
              <div key={esc.id} className="flex gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                <div className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${esc.type === 'Emergency' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'}`}><AlertCircle className="w-5 h-5" /></div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1"><p className="text-sm font-bold truncate">{esc.patientName}</p><span className="text-[10px] text-text-muted">{esc.triggeredAt}</span></div>
                  <p className="text-xs text-text-muted line-clamp-1">{esc.notes}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2.5 text-sm font-semibold text-emerald-600 hover:bg-emerald-50 rounded-xl">View All Escalations</button>
        </div>
      </div>
    </div>
  );
}

function FieldView() {
  return (
    <div className="space-y-8">
      <div><h1 className="text-3xl font-bold tracking-tight">Field Operations</h1><p className="text-text-muted mt-1">Monitoring device health and sync integrity across the district.</p></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard title="GPS Compliance" value="98.2%" icon={MapPin} color="bg-emerald-500" />
        <MetricCard title="Hardware Health" value="84%" icon={Database} color="bg-amber-500" />
        <MetricCard title="Audit Reconciliation" value="100%" icon={CheckCircle2} color="bg-blue-500" />
      </div>
      <div className="saas-card overflow-hidden">
        <div className="p-6 border-b border-border-subtle"><h3 className="font-bold text-lg">Worker Compliance Registry</h3></div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Worker</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Block</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Device Health</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Last Sync</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {MOCK_WORKERS.map((worker) => (
                <tr key={worker.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center font-bold text-xs text-text-muted">{worker.name.charAt(0)}</div><span className="text-sm font-semibold">{worker.name}</span></div></td>
                  <td className="px-6 py-4 text-sm text-text-muted">{worker.block}</td>
                  <td className="px-6 py-4"><div className="flex items-center gap-3"><div className="flex-1 h-1.5 w-24 bg-gray-100 rounded-full overflow-hidden"><div className={`h-full rounded-full ${worker.deviceHealth > 80 ? 'bg-emerald-500' : 'bg-amber-500'}`} style={{ width: `${worker.deviceHealth}%` }} /></div><span className="text-xs font-medium">{worker.deviceHealth}%</span></div></td>
                  <td className="px-6 py-4 text-sm text-text-muted">{worker.lastSync}</td>
                  <td className="px-6 py-4"><StatusBadge status={worker.deviceStatus === 'Online' ? 'Active' : 'Offline'} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function EscalationView() {
  return (
    <div className="space-y-8">
      <div><h1 className="text-3xl font-bold tracking-tight">Escalation Engine</h1><p className="text-text-muted mt-1">Automated risk detection and high-priority referral tracking.</p></div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {MOCK_ESCALATIONS.map((esc) => (
            <motion.div key={esc.id} whileHover={{ scale: 1.01 }} className="saas-card p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${esc.type === 'Emergency' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'}`}><AlertCircle className="w-6 h-6" /></div>
                  <div><h3 className="text-lg font-bold">{esc.patientName}</h3><p className="text-sm text-text-muted">Triggered by {esc.triggeredBy} • {esc.triggeredAt}</p></div>
                </div>
                <StatusBadge status={esc.type === 'Emergency' ? 'Critical' : 'Warning'} />
              </div>
              <div className="bg-gray-50 rounded-xl p-4 mb-6"><p className="text-sm leading-relaxed italic">"{esc.notes}"</p></div>
              <div className="flex items-center justify-between pt-4 border-t border-border-subtle">
                <div className="flex items-center gap-6"><div className="flex items-center gap-2 text-xs text-text-muted"><MapPin className="w-4 h-4" />{esc.currentLevel}</div><div className="flex items-center gap-2 text-xs text-text-muted"><Clock className="w-4 h-4" />4h 12m wait</div></div>
                <div className="flex gap-2"><button className="px-4 py-2 text-sm font-semibold text-text-muted hover:bg-gray-100 rounded-xl">Dismiss</button><button className="px-4 py-2 bg-text-main text-white text-sm font-semibold rounded-xl hover:opacity-90">Acknowledge</button></div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="space-y-6">
          <div className="saas-card p-6"><h3 className="font-bold text-lg mb-4">Escalation Logic</h3><div className="space-y-3">{[{ label: "HRP", desc: "Hb < 7, BP > 140/90" }, { label: "SAM", desc: "MUAC < 11.5cm" }].map((item, i) => (<div key={i} className="p-3 bg-gray-50 rounded-xl border border-border-subtle"><p className="text-xs font-bold mb-1">{item.label}</p><p className="text-[11px] text-text-muted leading-tight">{item.desc}</p></div>))}</div></div>
        </div>
      </div>
    </div>
  );
}

function AuditView() {
  const pilotCosts = [
    { category: "Hardware", item: "250 Tablets + Cases", cost: "₹25,00,000" },
    { category: "Reserves", item: "40% Attrition Fund", cost: "₹10,00,000" },
    { category: "Maintenance", item: "Field Logistics Buffer", cost: "₹4,50,000" },
    { category: "Training", item: "Initial + Churn Training", cost: "₹14,80,000" },
    { category: "Cloud & Data", item: "Gov-Cloud + SIM", cost: "₹6,50,000" },
  ];
  return (
    <div className="space-y-8">
      <div className="p-8 bg-text-main text-white rounded-3xl relative overflow-hidden shadow-2xl shadow-gray-200">
        <div className="relative z-10"><h2 className="text-3xl font-bold tracking-tight mb-2">Financial Infrastructure Model</h2><p className="text-white/60 max-w-2xl">Validated financial projections with dedicated reserves for operational resilience.</p></div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 saas-card overflow-hidden">
          <div className="p-6 border-b border-border-subtle"><h3 className="font-bold text-lg">Pilot Block Budget (Locked)</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead><tr className="bg-gray-50/50"><th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Category</th><th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Item Detail</th><th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider text-right">Cost (INR)</th></tr></thead>
              <tbody className="divide-y divide-border-subtle">
                {pilotCosts.map((c, i) => (<tr key={i} className="hover:bg-gray-50/50 transition-colors"><td className="px-6 py-4 text-sm font-bold">{c.category}</td><td className="px-6 py-4 text-sm text-text-muted">{c.item}</td><td className="px-6 py-4 text-sm font-bold text-right text-emerald-600">{c.cost}</td></tr>))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="space-y-6">
          <div className="saas-card p-6 bg-emerald-50 border-emerald-100"><h3 className="font-bold text-emerald-900 mb-4">Sustainability Plan</h3><div className="space-y-4">{["NHM Integration", "CSR Partnership", "Micro-Learning Shift"].map((s, i) => (<div key={i} className="flex gap-3"><div className="w-6 h-6 rounded-full bg-emerald-200 flex items-center justify-center text-xs font-bold text-emerald-700">{i+1}</div><p className="text-sm font-medium text-emerald-800">{s}</p></div>))}</div></div>
        </div>
      </div>
    </div>
  );
}

function ObjectionsView() {
  const objections = [
    { id: "FIN-01", title: "Hardware Attrition Fallacy", status: "Resolved", fix: "Implemented 40% Sinking Fund." },
    { id: "FIN-02", title: "Last Mile Logistics", status: "Resolved", fix: "Added ₹4.5L Maintenance Contingency." },
    { id: "FIN-03", title: "Media Storage Explosion", status: "Resolved", fix: "30-day auto-purge for non-critical media." },
  ];
  return (
    <div className="space-y-8">
      <div><h1 className="text-3xl font-bold tracking-tight">Audit Compliance</h1><p className="text-text-muted mt-1">Status of technical and financial audit objections.</p></div>
      <div className="grid grid-cols-1 gap-4">
        {objections.map((obj) => (
          <div key={obj.id} className="saas-card p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xs">{obj.id}</div>
              <div><h3 className="font-bold">{obj.title}</h3><p className="text-sm text-text-muted">{obj.fix}</p></div>
            </div>
            <StatusBadge status="Active" />
          </div>
        ))}
      </div>
    </div>
  );
}

function EngineeringView() {
  const [selected, setSelected] = useState(0);
  const modules = ["Offline Telemedicine", "Nutrition Tracking", "Maternal Monitoring", "Vaccine Reminders"];
  return (
    <div className="space-y-8">
      <div><h1 className="text-3xl font-bold tracking-tight">Engineering Specs</h1><p className="text-text-muted mt-1">Detailed technical breakdown of core modules.</p></div>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="space-y-2">
          {modules.map((m, i) => (
            <button key={i} onClick={() => setSelected(i)} className={`w-full text-left px-4 py-3 rounded-xl transition-all border ${selected === i ? 'bg-text-main text-white border-text-main shadow-lg' : 'bg-white border-border-subtle text-text-muted hover:border-gray-300'}`}>
              <p className="text-[10px] font-bold uppercase opacity-50 mb-1">Module 0{i+1}</p><p className="font-bold">{m}</p>
            </button>
          ))}
        </div>
        <div className="lg:col-span-3 saas-card p-8">
          <div className="flex items-center gap-4 mb-8 pb-6 border-b border-border-subtle">
            <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600"><Database className="w-6 h-6" /></div>
            <div><h3 className="text-xl font-bold">{modules[selected]}</h3><p className="text-sm text-text-muted">Engineering Specification v1.0</p></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <SpecItem title="Offline Logic" content="Atomic SQLite writes with WAL mode. Auto-save every 30s." />
            <SpecItem title="Sync Mechanism" content="Priority-Queue: Critical Vitals > Routine > Media." />
            <SpecItem title="Validation" content="Hard-stop range checks and double-entry enforcement." />
            <SpecItem title="Conflict Resolution" content="UUID-based deduplication and semantic merging." />
          </div>
        </div>
      </div>
    </div>
  );
}

function SpecItem({ title, content }: any) {
  return (<div><p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1">{title}</p><p className="text-sm text-text-main leading-relaxed">{content}</p></div>);
}

function FMEAView() {
  const modes = [
    { mode: "7-Day No Network", impact: "Mitigated", fix: "SQLite Wasm + Priority Sync." },
    { mode: "Device Storage Full", impact: "Resolved", fix: "Auto-purge synced media > 15 days." },
    { mode: "Duplicate Sync", impact: "Resolved", fix: "Vector clocks + Semantic merge." },
  ];
  return (
    <div className="space-y-8">
      <div className="p-8 bg-amber-50 border border-amber-100 rounded-3xl"><h2 className="text-2xl font-bold text-amber-900 mb-2">FMEA / Stress Test Report</h2><p className="text-amber-800/80">Simulating systemic failures in rural extremes.</p></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {modes.map((m, i) => (
          <div key={i} className="saas-card p-6">
            <p className="text-[10px] font-bold text-amber-600 uppercase tracking-widest mb-2">{m.mode}</p>
            <h3 className="font-bold mb-3">{m.impact}</h3>
            <p className="text-sm text-text-muted">{m.fix}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ArchitectureView() {
  const components = [
    { name: "Frontend Stack", tech: "React + PWA", reason: "Offline asset caching." },
    { name: "Storage Engine", tech: "SQLite Wasm", reason: "Relational integrity offline." },
    { name: "Sync Engine", tech: "Background Sync API", reason: "Priority-based delta sync." },
  ];
  return (
    <div className="space-y-8">
      <div><h1 className="text-3xl font-bold tracking-tight">Technical Architecture</h1><p className="text-text-muted mt-1">Offline-first infrastructure designed for rural resilience.</p></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {components.map((c, i) => (
          <div key={i} className="saas-card p-6">
            <h3 className="font-bold mb-2">{c.name}</h3>
            <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 mb-4"><p className="text-xs font-bold text-blue-600 mb-1">Stack</p><p className="text-sm font-medium text-blue-900">{c.tech}</p></div>
            <p className="text-xs text-text-muted">{c.reason}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function UXView() {
  const flows = [
    { role: "ASHA Worker", flow: "Task List -> Action -> Numeric Stepper -> Done.", reduction: "Navigation depth reduced to 2 levels." },
    { role: "ANM Worker", flow: "Child Photo -> +/- for Weight -> Advice Icon.", reduction: "Elimination of text fields." },
  ];
  return (
    <div className="space-y-8">
      <div className="p-8 bg-emerald-900 text-white rounded-3xl"><h2 className="text-2xl font-bold mb-2">Rural-Native UX System</h2><p className="text-white/60">Simplified, icon-first interface optimized for field resilience.</p></div>
      <div className="grid grid-cols-1 gap-6">
        {flows.map((f, i) => (
          <div key={i} className="saas-card p-6 border-l-8 border-emerald-600">
            <h3 className="text-xl font-bold mb-4">{f.role}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div><p className="text-[10px] font-bold text-emerald-600 uppercase mb-1">Workflow</p><p className="text-sm">{f.flow}</p></div>
              <div><p className="text-[10px] font-bold text-emerald-600 uppercase mb-1">Friction Reduction</p><p className="text-sm">{f.reduction}</p></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BriefingView() {
  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      <div className="border-b border-border-subtle pb-8 flex justify-between items-end">
        <div><h1 className="text-4xl font-bold tracking-tight">Project Briefing: DRHMS</h1><p className="text-text-muted mt-2 font-mono text-sm uppercase">Document ID: DRHMS-EXEC-2026-001</p></div>
        <div className="text-right"><p className="text-xs font-bold text-text-muted uppercase">Issue Date</p><p className="font-bold">March 01, 2026</p></div>
      </div>
      <section className="space-y-4">
        <h3 className="text-xl font-bold flex items-center gap-2"><AlertCircle className="w-6 h-6 text-rose-500" />1. Operational Problem</h3>
        <div className="saas-card p-6 bg-gray-50/50 leading-relaxed text-text-main space-y-4">
          <p>The current rural health infrastructure suffers from <span className="font-bold">critical data fragmentation</span> and <span className="font-bold">delayed emergency response</span>. In remote blocks, maternal and infant mortality rates remain high due to the "Three Delays".</p>
          <p>Existing digital tools fail in the field because they assume constant connectivity. DRHMS solves this via an <span className="font-bold">offline-first architecture</span>.</p>
        </div>
      </section>
      <section className="space-y-4">
        <h3 className="text-xl font-bold flex items-center gap-2"><Network className="w-6 h-6 text-blue-500" />2. Technical Architecture</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="saas-card p-6"><h4 className="text-xs font-bold text-blue-600 uppercase mb-2">Offline-First Core</h4><p className="text-sm text-text-muted">Utilizes SQLite Wasm for local storage. All clinical entry and risk flagging remains 100% functional without network.</p></div>
          <div className="saas-card p-6"><h4 className="text-xs font-bold text-blue-600 uppercase mb-2">Priority Sync</h4><p className="text-sm text-text-muted">Background protocol that prioritizes Critical Vitals over routine data, optimized for 2G/Edge signals.</p></div>
        </div>
      </section>
      <div className="pt-16 border-t border-border-subtle grid grid-cols-2 gap-20">
        <div><div className="w-48 h-px bg-gray-200 mb-4" /><p className="text-xs font-bold text-text-muted uppercase">Submitted by</p><p className="font-bold">Chief Health Informatics Officer</p></div>
        <div className="text-right"><div className="w-48 h-px bg-gray-200 mb-4 ml-auto" /><p className="text-xs font-bold text-text-muted uppercase">Approved by</p><p className="font-bold">District Collector & Magistrate</p></div>
      </div>
    </div>
  );
}
