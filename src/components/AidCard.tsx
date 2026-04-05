import React from 'react';
import { AidRequest, UrgencyLevel } from '../types';
import { Shield, Clock, MapPin, TrendingUp, AlertTriangle, CheckCircle, Info, User, Stethoscope, GraduationCap, CloudLightning, Utensils, HelpCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface AidCardProps {
  request: AidRequest;
  onClick: (request: AidRequest) => void;
  highlighted?: boolean;
}

const categoryIcons = {
  medical: <Stethoscope className="w-3 h-3" />,
  education: <GraduationCap className="w-3 h-3" />,
  disaster: <CloudLightning className="w-3 h-3" />,
  hunger: <Utensils className="w-3 h-3" />,
  other: <HelpCircle className="w-3 h-3" />,
};

const urgencyColors = {
  Low: 'bg-blue-50 text-blue-700 border-blue-100',
  Medium: 'bg-yellow-50 text-yellow-700 border-yellow-100',
  High: 'bg-orange-50 text-orange-700 border-orange-100',
  Critical: 'bg-red-50 text-red-700 border-red-100 animate-pulse',
};

export default function AidCard({ request, onClick, highlighted }: AidCardProps) {
  const progress = (request.raisedAmount / request.requiredAmount) * 100;
  
  const badgeColors = {
    Verified: 'bg-green-100 text-green-800 border-green-200',
    Risky: 'bg-amber-100 text-amber-800 border-amber-200',
    Suspicious: 'bg-red-100 text-red-800 border-red-200',
  };

  const badgeIcons = {
    Verified: <CheckCircle className="w-3 h-3" />,
    Risky: <Info className="w-3 h-3" />,
    Suspicious: <AlertTriangle className="w-3 h-3" />,
  };

  return (
    <motion.div
      id={`request-${request.id}`}
      whileHover={{ y: -4 }}
      animate={highlighted ? { 
        scale: [1, 1.02, 1],
        boxShadow: [
          "0 0 0 0px rgba(239, 68, 68, 0)",
          "0 0 0 4px rgba(239, 68, 68, 0.4)",
          "0 0 0 0px rgba(239, 68, 68, 0)"
        ]
      } : {}}
      transition={highlighted ? { 
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      } : {}}
      onClick={() => onClick(request)}
      className={cn(
        "bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden cursor-pointer hover:shadow-md transition-all group relative",
        highlighted && "border-red-500 ring-2 ring-red-500/20"
      )}
    >
      {highlighted && (
        <div className="absolute top-0 left-0 right-0 z-10 bg-red-600 text-white text-[10px] font-bold py-1 text-center uppercase tracking-widest">
          Urgent Case Selected
        </div>
      )}
      <div className="h-48 bg-slate-100 relative overflow-hidden">
        {request.proofUrl ? (
          <img 
            src={request.proofUrl} 
            alt={request.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400">
            <Shield className="w-12 h-12 opacity-20" />
          </div>
        )}
        <div className="absolute top-3 right-3">
          <span className={cn(
            "px-2 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 border shadow-sm backdrop-blur-md",
            badgeColors[request.trustBadge]
          )}>
            {badgeIcons[request.trustBadge]}
            {request.trustBadge}
          </span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          <div className="flex items-center justify-between">
            <span className="bg-[#138808] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-1">
              {categoryIcons[request.category]}
              {request.category}
            </span>
            <span className={cn(
              "px-2 py-0.5 rounded text-[10px] font-bold border uppercase tracking-wider",
              urgencyColors[request.urgency]
            )}>
              {request.urgency}
            </span>
          </div>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center">
            <User className="w-3 h-3 text-slate-400" />
          </div>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{request.authorName}</span>
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-1">{request.title}</h3>
        <p className="text-sm text-slate-600 mb-4 line-clamp-2 h-10">{request.description}</p>
        
        {/* AI Insight Snippet */}
        <div className="mb-4 p-2 bg-blue-50/50 rounded-lg border border-blue-100/50 flex items-start gap-2">
          <Shield className="w-3 h-3 text-blue-600 mt-0.5 shrink-0" />
          <p className="text-[10px] text-blue-800 font-medium italic">AI: "{request.aiAnalysis.substring(0, 60)}..."</p>
        </div>
        
        <div className="flex items-center gap-4 mb-4 text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {request.location.address}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {new Date(request.createdAt).toLocaleDateString()}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold">
            <span className="text-slate-900">₹{request.raisedAmount.toLocaleString()} raised</span>
            <span className="text-slate-500">Target: ₹{request.requiredAmount.toLocaleString()}</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              className={cn(
                "h-full rounded-full",
                progress >= 100 ? "bg-[#138808]" : "bg-[#002147]"
              )}
            />
          </div>
          <div className="flex justify-between items-center pt-2">
            <div className="flex items-center gap-1 text-[10px] font-bold text-[#FF9933]">
              <TrendingUp className="w-3 h-3" />
              {Math.round(progress)}% Funded
            </div>
            <div className="text-[10px] font-medium text-slate-400">
              AI Trust Score: <span className={cn(
                "font-bold",
                request.trustScore > 80 ? "text-green-600" : request.trustScore > 50 ? "text-amber-600" : "text-red-600"
              )}>{request.trustScore}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
