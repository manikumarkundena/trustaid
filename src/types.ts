export type UserRole = 'viewer' | 'donor' | 'volunteer' | 'admin';
export type UrgencyLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  skills?: string[];
  location?: { lat: number; lng: number };
  createdAt: string;
}

export type AidCategory = 'medical' | 'education' | 'disaster' | 'hunger' | 'other';
export type AidStatus = 'pending' | 'active' | 'completed' | 'rejected';
export type TrustBadge = 'Verified' | 'Risky' | 'Suspicious';

export interface AidRequest {
  id: string;
  title: string;
  description: string;
  category: AidCategory;
  requiredAmount: number;
  raisedAmount: number;
  location: { lat: number; lng: number; address: string };
  proofUrl?: string;
  status: AidStatus;
  trustScore: number;
  trustBadge: TrustBadge;
  aiAnalysis: string;
  authorUid: string;
  authorName: string;
  createdAt: string;
  urgency: UrgencyLevel;
  contactInfo?: string;
  usageBreakdown?: string;
}

export interface Donation {
  id: string;
  requestId: string;
  donorUid: string;
  donorName: string;
  amount: number;
  timestamp: string;
}

export interface FundUpdate {
  id: string;
  requestId: string;
  amountUsed: number;
  purpose: string;
  timestamp: string;
}
