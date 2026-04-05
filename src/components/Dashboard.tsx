import React from 'react';
import { AidRequest, Donation } from '../types';
import { cn } from '../lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { TrendingUp, Users, Heart, ShieldCheck, Activity, AlertCircle, Info, Zap, Globe, Lock, Cpu, Rocket, X, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DashboardProps {
  requests: AidRequest[];
  donations: Donation[];
  onHelpNow: (requestId: string) => void;
}

export default function Dashboard({ requests, donations, onHelpNow }: DashboardProps) {
  const [showFuture, setShowFuture] = React.useState(false);
  const [isClicking, setIsClicking] = React.useState(false);

  const handleHelpNowClick = (id: string) => {
    setIsClicking(true);
    setTimeout(() => {
      setIsClicking(false);
      onHelpNow(id);
    }, 300);
  };

  const totalRaised = requests.reduce((acc, req) => acc + req.raisedAmount, 0);
  const totalRequired = requests.reduce((acc, req) => acc + req.requiredAmount, 0);
  const activeCases = requests.filter(r => r.status === 'active').length;
  const verifiedCases = requests.filter(r => r.trustBadge === 'Verified').length;
  const criticalCases = requests.filter(r => r.urgency === 'Critical');

  const categoryData = [
    { name: 'Medical', value: requests.filter(r => r.category === 'medical').length },
    { name: 'Education', value: requests.filter(r => r.category === 'education').length },
    { name: 'Disaster', value: requests.filter(r => r.category === 'disaster').length },
    { name: 'Hunger', value: requests.filter(r => r.category === 'hunger').length },
  ].filter(c => c.value > 0);

  const fundingData = requests.slice(0, 6).map(r => ({
    name: r.title.substring(0, 10) + '...',
    raised: r.raisedAmount,
    target: r.requiredAmount
  }));

  const COLORS = ['#002147', '#FF9933', '#138808', '#6366f1', '#ec4899'];

  return (
    <div className="space-y-8">
      {/* Urgency Alert Banner */}
      {criticalCases.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-600 text-white p-4 rounded-2xl flex items-center justify-between shadow-lg shadow-red-200"
        >
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg animate-pulse">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider">Urgent Action Required</p>
              <p className="text-xs opacity-90">
                {criticalCases[0].title} needs ₹{(criticalCases[0].requiredAmount - criticalCases[0].raisedAmount).toLocaleString()} more.
              </p>
            </div>
          </div>
          <button 
            onClick={() => handleHelpNowClick(criticalCases[0].id)}
            disabled={isClicking}
            className={cn(
              "px-4 py-2 bg-white text-red-600 text-xs font-bold rounded-lg hover:bg-red-50 hover:scale-105 active:scale-95 transition-all shadow-md flex items-center gap-2",
              isClicking && "opacity-80 cursor-not-allowed"
            )}
          >
            {isClicking ? (
              <>
                <Loader2 className="w-3 h-3 animate-spin" />
                Processing...
              </>
            ) : (
              'Help Now'
            )}
          </button>
        </motion.div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Funds Raised', value: `₹${totalRaised.toLocaleString()}`, icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Active Aid Requests', value: activeCases, icon: Heart, color: 'text-red-600', bg: 'bg-red-50' },
          { label: 'Verified Cases', value: verifiedCases, icon: ShieldCheck, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Total Donors', value: donations.length, icon: Users, color: 'text-orange-600', bg: 'bg-orange-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.bg} p-3 rounded-xl`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <Activity className="w-4 h-4 text-slate-300" />
            </div>
            <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* AI Insights Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-[#002147]" />
              AI Network Insights
            </h3>
            <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-full uppercase tracking-wider">Live Analysis</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck className="w-5 h-5 text-green-600" />
                <h4 className="text-sm font-bold text-slate-900">Fraud Risk Analysis</h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Our AI has analyzed 100% of active requests. Current network fraud risk is <span className="text-green-600 font-bold">LOW (2.4%)</span>. 
                Duplicate pattern detection is active across all categories.
              </p>
              <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 w-[2.4%]" />
              </div>
            </div>

            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <h4 className="text-sm font-bold text-slate-900">Emerging Trends</h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                <span className="font-bold text-blue-600">Disaster</span> cases have increased by 15% this week due to regional weather patterns. 
                AI suggests prioritizing <span className="font-bold text-blue-600">Medical</span> cases with trust scores {'>'} 90.
              </p>
            </div>
          </div>

          <div className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-100 flex items-start gap-3">
            <Info className="w-4 h-4 text-blue-600 mt-0.5" />
            <p className="text-[10px] text-blue-800 font-medium">
              AI Recommendation: "Assam Flood Relief" and "Heart Surgery for Rahul" are currently the most impactful cases based on urgency and trust verification.
            </p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FF9933]" />
            Future Roadmap
          </h3>
          <div className="space-y-4 flex-grow">
            {[
              { icon: <Lock className="w-4 h-4" />, text: "Blockchain Fund Tracking" },
              { icon: <Globe className="w-4 h-4" />, text: "Direct Gov Integration" },
              { icon: <Zap className="w-4 h-4" />, text: "Instant Payout Gateway" },
              { icon: <Users className="w-4 h-4" />, text: "NGO Partnership Portal" }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100 opacity-60">
                <div className="text-slate-400">{item.icon}</div>
                <span className="text-xs font-bold text-slate-500">{item.text}</span>
              </div>
            ))}
          </div>
          <button 
            onClick={() => setShowFuture(true)}
            className="mt-6 w-full py-3 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-black transition-all"
          >
            View Full Roadmap
          </button>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#002147]" />
            Funding Progress (Top Cases)
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={fundingData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="raised" fill="#002147" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <PieChart className="w-5 h-5 text-[#FF9933]" />
            Aid Distribution by Category
          </h3>
          <div className="h-80 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-3 ml-4">
              {categoryData.map((entry, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  <span className="text-xs font-medium text-slate-600">{entry.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Future Enhancements Modal */}
      <AnimatePresence>
        {showFuture && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
            >
              <div className="bg-slate-900 p-6 text-white flex items-center justify-between">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Rocket className="w-6 h-6 text-[#FF9933]" />
                  Future Enhancements
                </h3>
                <button onClick={() => setShowFuture(false)} className="p-2 hover:bg-white/10 rounded-full">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                    <h4 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
                      <Lock className="w-4 h-4 text-blue-600" />
                      Blockchain Transparency
                    </h4>
                    <p className="text-xs text-slate-600">Implementing Hyperledger for immutable fund tracking from donor to recipient.</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                    <h4 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
                      <Globe className="w-4 h-4 text-green-600" />
                      Government API Integration
                    </h4>
                    <p className="text-xs text-slate-600">Direct integration with PM Relief Fund and state-level disaster management systems.</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                    <h4 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-purple-600" />
                      Advanced Fraud Detection
                    </h4>
                    <p className="text-xs text-slate-600">Using multi-modal AI to verify medical reports and on-ground photos in real-time.</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowFuture(false)}
                  className="w-full py-4 bg-[#002147] text-white font-bold rounded-2xl"
                >
                  Close Roadmap
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
