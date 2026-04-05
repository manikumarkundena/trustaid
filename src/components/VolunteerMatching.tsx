import React, { useState, useEffect } from 'react';
import { UserProfile, AidRequest } from '../types';
import { HandHelping, MapPin, CheckCircle, Search, Filter } from 'lucide-react';
import { motion } from 'motion/react';

interface VolunteerMatchingProps {
  user: UserProfile;
  requests: AidRequest[];
}

export default function VolunteerMatching({ user, requests }: VolunteerMatchingProps) {
  const [nearbyRequests, setNearbyRequests] = useState<AidRequest[]>([]);
  
  useEffect(() => {
    // Simple mock logic for "nearby" - in real app would use lat/lng distance
    setNearbyRequests(requests.filter(r => r.status === 'active').slice(0, 3));
  }, [requests]);

  return (
    <div className="space-y-8">
      <div className="bg-[#002147] text-white p-8 rounded-2xl border-b-4 border-[#FF9933] shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-[#FF9933] p-3 rounded-2xl">
              <HandHelping className="w-8 h-8 text-[#002147]" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Volunteer Command Center</h2>
              <p className="text-slate-300 text-sm">Welcome back, {user.displayName}. Your skills are making a difference.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/20 text-center">
              <p className="text-xs uppercase tracking-widest opacity-60">Impact Points</p>
              <p className="text-xl font-bold">1,240</p>
            </div>
            <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/20 text-center">
              <p className="text-xs uppercase tracking-widest opacity-60">Tasks Done</p>
              <p className="text-xl font-bold">12</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Search className="w-5 h-5 text-[#002147]" />
              Opportunities Near You
            </h3>
            <button className="text-xs font-bold text-[#002147] flex items-center gap-1 hover:underline">
              <Filter className="w-3 h-3" /> Filter by Skills
            </button>
          </div>

          <div className="space-y-4">
            {nearbyRequests.map((request) => (
              <motion.div
                key={request.id}
                whileHover={{ x: 4 }}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center"
              >
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="w-8 h-8 text-slate-400" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 bg-blue-50 text-blue-700 rounded border border-blue-100">
                      {request.category}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      {request.location.address}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">{request.title}</h4>
                  <p className="text-sm text-slate-500 line-clamp-1">{request.description}</p>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <button className="px-6 py-2 bg-[#002147] text-white text-sm font-bold rounded-lg hover:bg-[#003366] transition-all">
                    Apply to Help
                  </button>
                  <span className="text-[10px] font-medium text-slate-400 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-green-500" /> 3 volunteers assigned
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-6">Your Registered Skills</h3>
            <div className="flex flex-wrap gap-2">
              {user.skills?.map((skill, i) => (
                <span key={i} className="px-3 py-1.5 bg-slate-50 text-slate-700 text-xs font-bold rounded-lg border border-slate-200">
                  {skill}
                </span>
              ))}
              <button className="px-3 py-1.5 bg-[#FF9933]/10 text-[#FF9933] text-xs font-bold rounded-lg border border-[#FF9933]/20 hover:bg-[#FF9933]/20 transition-all">
                + Add Skill
              </button>
            </div>
          </div>

          <div className="bg-[#138808]/5 p-8 rounded-2xl border border-[#138808]/10">
            <h3 className="text-sm font-bold text-[#138808] uppercase tracking-wider mb-4">Volunteer Guidelines</h3>
            <ul className="space-y-3">
              {[
                "Always carry official ID",
                "Verify proof on-ground",
                "Report any suspicious activity",
                "Maintain transparency in updates"
              ].map((text, i) => (
                <li key={i} className="text-xs text-slate-600 flex items-start gap-2">
                  <CheckCircle className="w-3 h-3 text-[#138808] mt-0.5" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
