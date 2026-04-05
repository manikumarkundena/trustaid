import React, { useState } from 'react';
import { AidCategory, UrgencyLevel } from '../types';
import { X, Upload, ShieldCheck, Loader2, AlertCircle, Phone, FileText, PieChart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AidFormProps {
  onClose: () => void;
  onSubmit: (data: any) => Promise<void>;
}

export default function AidForm({ onClose, onSubmit }: AidFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'medical' as AidCategory,
    urgency: 'Medium' as UrgencyLevel,
    requiredAmount: '',
    address: '',
    proofUrl: '',
    contactInfo: '',
    usageBreakdown: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit({
        ...formData,
        requiredAmount: Number(formData.requiredAmount),
        location: { lat: 20.5937, lng: 78.9629, address: formData.address } // Default India center for demo
      });
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden"
      >
        <div className="bg-[#002147] p-6 text-white flex items-center justify-between border-b-4 border-[#FF9933]">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-[#FF9933]" />
            <h2 className="text-xl font-bold">Submit Aid Request</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Request Title</label>
              <input
                required
                type="text"
                placeholder="e.g., Urgent Surgery for Child"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-[#002147] focus:border-transparent outline-none transition-all"
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Category</label>
              <select
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-[#002147] focus:border-transparent outline-none transition-all"
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value as AidCategory })}
              >
                <option value="medical">Medical Aid</option>
                <option value="education">Education Support</option>
                <option value="disaster">Disaster Relief</option>
                <option value="hunger">Food & Hunger</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Detailed Description</label>
            <textarea
              required
              rows={4}
              placeholder="Provide full details of the situation. AI will analyze this for trust score."
              className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-[#002147] focus:border-transparent outline-none transition-all resize-none"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Required Amount (₹)</label>
              <input
                required
                type="number"
                placeholder="e.g., 50000"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-[#002147] focus:border-transparent outline-none transition-all"
                value={formData.requiredAmount}
                onChange={e => setFormData({ ...formData, requiredAmount: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                <AlertCircle className="w-3 h-3 text-[#FF9933]" /> Urgency Level
              </label>
              <select
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-[#002147] focus:border-transparent outline-none transition-all"
                value={formData.urgency}
                onChange={e => setFormData({ ...formData, urgency: e.target.value as UrgencyLevel })}
              >
                <option value="Low">Low - Not Immediate</option>
                <option value="Medium">Medium - Needed Soon</option>
                <option value="High">High - Urgent</option>
                <option value="Critical">Critical - Life Threatening</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                <Phone className="w-3 h-3" /> Contact Info
              </label>
              <input
                required
                type="text"
                placeholder="Phone or Email"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-[#002147] focus:border-transparent outline-none transition-all"
                value={formData.contactInfo}
                onChange={e => setFormData({ ...formData, contactInfo: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Location / Address</label>
              <input
                required
                type="text"
                placeholder="City, State"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-[#002147] focus:border-transparent outline-none transition-all"
                value={formData.address}
                onChange={e => setFormData({ ...formData, address: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
              <PieChart className="w-3 h-3" /> Fund Usage Breakdown
            </label>
            <textarea
              required
              rows={2}
              placeholder="e.g., Surgery: 30K, Medicines: 10K, Hospital: 10K"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-[#002147] focus:border-transparent outline-none transition-all resize-none"
              value={formData.usageBreakdown}
              onChange={e => setFormData({ ...formData, usageBreakdown: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Proof Image URL (Optional)</label>
            <div className="flex gap-2">
              <input
                type="url"
                placeholder="https://example.com/image.jpg"
                className="flex-1 px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-[#002147] focus:border-transparent outline-none transition-all"
                value={formData.proofUrl}
                onChange={e => setFormData({ ...formData, proofUrl: e.target.value })}
              />
              <div className="bg-slate-50 px-4 py-2.5 rounded-lg border border-dashed border-slate-300 flex items-center gap-2 text-slate-400 text-sm">
                <Upload className="w-4 h-4" />
                <span>Upload</span>
              </div>
            </div>
          </div>

          <div className="pt-4 flex gap-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 rounded-lg border border-slate-200 font-bold text-slate-600 hover:bg-slate-50 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-3 rounded-lg bg-[#002147] text-white font-bold hover:bg-[#003366] transition-all flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing Trust...
                </>
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5" />
                  Submit for Verification
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
