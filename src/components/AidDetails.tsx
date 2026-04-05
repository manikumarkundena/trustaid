import React, { useState, useEffect } from 'react';
import { AidRequest, Donation, FundUpdate } from '../types';
import { X, ShieldCheck, Heart, History, TrendingUp, AlertCircle, Info, CheckCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import ReactMarkdown from 'react-markdown';

interface AidDetailsProps {
  request: AidRequest;
  donations: Donation[];
  updates: FundUpdate[];
  onClose: () => void;
  onDonate: (amount: number) => Promise<void>;
  onAddUpdate: (amount: number, purpose: string) => Promise<void>;
  currentUserRole: string;
  isAuthor: boolean;
}

export default function AidDetails({ 
  request, 
  donations, 
  updates, 
  onClose, 
  onDonate, 
  onAddUpdate,
  currentUserRole,
  isAuthor
}: AidDetailsProps) {
  const [donateAmount, setDonateAmount] = useState('');
  const [updateAmount, setUpdateAmount] = useState('');
  const [updatePurpose, setUpdatePurpose] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'info' | 'donations' | 'tracking'>('info');

  const progress = (request.raisedAmount / request.requiredAmount) * 100;

  const handleDonate = async () => {
    if (!donateAmount || isNaN(Number(donateAmount))) return;
    setLoading(true);
    try {
      await onDonate(Number(donateAmount));
      setDonateAmount('');
    } finally {
      setLoading(false);
    }
  };

  const handleAddUpdate = async () => {
    if (!updateAmount || !updatePurpose) return;
    setLoading(true);
    try {
      await onAddUpdate(Number(updateAmount), updatePurpose);
      setUpdateAmount('');
      setUpdatePurpose('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col"
      >
        <div className="bg-[#002147] p-6 text-white flex items-center justify-between border-b-4 border-[#FF9933] shrink-0">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-[#FF9933]" />
            <div>
              <h2 className="text-xl font-bold line-clamp-1">{request.title}</h2>
              <p className="text-[10px] uppercase tracking-wider text-slate-300">Case ID: {request.id.substring(0, 8)}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: Info */}
              <div className="lg:col-span-2 space-y-8">
                <div className="flex gap-4 border-b border-slate-100 pb-4">
                  {['info', 'donations', 'tracking'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab as any)}
                      className={cn(
                        "text-sm font-bold uppercase tracking-wider pb-2 px-2 transition-all border-b-2",
                        activeTab === tab ? "border-[#002147] text-[#002147]" : "border-transparent text-slate-400 hover:text-slate-600"
                      )}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {activeTab === 'info' && (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                      <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                        <Info className="w-4 h-4 text-[#002147]" />
                        Description
                      </h3>
                      <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">{request.description}</p>
                    </div>

                    <div className="bg-[#fffbeb] p-6 rounded-xl border border-amber-200">
                      <h3 className="text-sm font-bold text-amber-900 mb-3 flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-amber-600" />
                        AI Trust Analysis
                      </h3>
                      <div className="prose prose-sm max-w-none text-amber-800">
                        <ReactMarkdown>{request.aiAnalysis}</ReactMarkdown>
                      </div>
                      <div className="mt-4 flex items-center gap-3">
                        <div className="flex-1 h-2 bg-amber-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-amber-500 rounded-full" 
                            style={{ width: `${request.trustScore}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-amber-700">{request.trustScore}/100</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'donations' && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    {donations.length === 0 ? (
                      <div className="text-center py-12 text-slate-400">
                        <Heart className="w-12 h-12 mx-auto mb-4 opacity-20" />
                        <p>No donations yet. Be the first to help!</p>
                      </div>
                    ) : (
                      donations.map((donation) => (
                        <div key={donation.id} className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-xl shadow-sm">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-[#002147]">
                              <Heart className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-slate-900">{donation.donorName}</p>
                              <p className="text-[10px] text-slate-400 uppercase tracking-tighter">{new Date(donation.timestamp).toLocaleString()}</p>
                            </div>
                          </div>
                          <div className="text-lg font-bold text-[#138808]">₹{donation.amount.toLocaleString()}</div>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activeTab === 'tracking' && (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    {/* Visual Impact Timeline */}
                    <div className="bg-[#f0fdf4] p-6 rounded-2xl border border-green-100">
                      <h3 className="text-sm font-bold text-green-900 mb-6 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        Impact Progress
                      </h3>
                      <div className="flex justify-between relative mb-8">
                        <div className="absolute top-4 left-0 right-0 h-0.5 bg-green-200 z-0" />
                        {[
                          { label: 'Request Verified', done: true },
                          { label: 'Funding Goal', done: progress >= 100 },
                          { label: 'Aid Delivered', done: updates.length > 0 },
                          { label: 'Impact Verified', done: false }
                        ].map((step, i) => (
                          <div key={i} className="relative z-10 flex flex-col items-center gap-2">
                            <div className={cn(
                              "w-8 h-8 rounded-full flex items-center justify-center border-2",
                              step.done ? "bg-green-600 border-green-600 text-white" : "bg-white border-slate-200 text-slate-300"
                            )}>
                              {step.done ? <CheckCircle className="w-4 h-4" /> : <div className="w-2 h-2 rounded-full bg-current" />}
                            </div>
                            <span className={cn("text-[10px] font-bold uppercase tracking-tighter", step.done ? "text-green-800" : "text-slate-400")}>
                              {step.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="relative pl-8 space-y-8 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                      {updates.length === 0 ? (
                        <div className="text-center py-12 text-slate-400 ml-[-2rem]">
                          <History className="w-12 h-12 mx-auto mb-4 opacity-20" />
                          <p>No fund usage updates yet.</p>
                        </div>
                      ) : (
                        updates.map((update) => (
                          <div key={update.id} className="relative">
                            <div className="absolute -left-[25px] top-1 w-4 h-4 rounded-full bg-white border-4 border-[#138808] z-10" />
                            <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                              <div className="flex justify-between items-start mb-2">
                                <span className="text-xs font-bold text-[#138808] uppercase tracking-wider">₹{update.amountUsed.toLocaleString()} used</span>
                                <span className="text-[10px] text-slate-400">{new Date(update.timestamp).toLocaleDateString()}</span>
                              </div>
                              <p className="text-sm text-slate-600">{update.purpose}</p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    {isAuthor && (
                      <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">Post Fund Usage Update</h4>
                        <div className="flex gap-4">
                          <input
                            type="number"
                            placeholder="Amount used"
                            className="w-32 px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-[#002147]"
                            value={updateAmount}
                            onChange={e => setUpdateAmount(e.target.value)}
                          />
                          <input
                            type="text"
                            placeholder="Purpose (e.g., Medicines, Hospital fees)"
                            className="flex-1 px-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-[#002147]"
                            value={updatePurpose}
                            onChange={e => setUpdatePurpose(e.target.value)}
                          />
                          <button
                            onClick={handleAddUpdate}
                            disabled={loading}
                            className="px-6 py-2 bg-[#138808] text-white font-bold rounded-lg hover:bg-[#0f6b06] transition-all disabled:opacity-50"
                          >
                            Post
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Right Column: Donation Action */}
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-lg">
                  <div className="mb-6">
                    <div className="flex justify-between text-sm font-bold mb-2">
                      <span className="text-slate-900">₹{request.raisedAmount.toLocaleString()}</span>
                      <span className="text-slate-400">of ₹{request.requiredAmount.toLocaleString()}</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden mb-2">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(progress, 100)}%` }}
                        className="h-full bg-[#138808] rounded-full"
                      />
                    </div>
                    <p className="text-[10px] text-slate-500 text-center font-medium uppercase tracking-widest">
                      {Math.round(progress)}% Funded • {donations.length} Donors
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">₹</span>
                      <input
                        type="number"
                        placeholder="Enter amount"
                        className="w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-[#002147] font-bold text-lg"
                        value={donateAmount}
                        onChange={e => setDonateAmount(e.target.value)}
                      />
                    </div>
                    <button
                      onClick={handleDonate}
                      disabled={loading || !donateAmount}
                      className="w-full py-4 bg-[#002147] text-white font-bold rounded-xl hover:bg-[#003366] transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Heart className="w-5 h-5" />}
                      Support this Cause
                    </button>
                    <p className="text-[10px] text-slate-400 text-center">
                      Payments are simulated. Your trust is our priority.
                    </p>
                  </div>
                </div>

                <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                  <h4 className="text-xs font-bold text-blue-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4" />
                    Transparency Guarantee
                  </h4>
                  <p className="text-xs text-blue-800 leading-relaxed">
                    TrustAid+ ensures that every rupee donated is tracked. The requester is required to upload proof of usage for all funds withdrawn.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
