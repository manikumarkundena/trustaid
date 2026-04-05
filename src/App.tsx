import React, { useState, useEffect } from 'react';
import { auth, db } from './lib/firebase';
import { 
  onAuthStateChanged, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut 
} from 'firebase/auth';
import { 
  collection, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  doc, 
  query, 
  orderBy, 
  setDoc, 
  getDoc,
  serverTimestamp 
} from 'firebase/firestore';
import { UserProfile, AidRequest, Donation, FundUpdate, UserRole } from './types';
import { cn } from './lib/utils';
import Layout from './components/Layout';
import AidCard from './components/AidCard';
import AidForm from './components/AidForm';
import AidDetails from './components/AidDetails';
import Dashboard from './components/Dashboard';
import VolunteerMatching from './components/VolunteerMatching';
import { ShieldCheck, Plus, LogIn, Loader2, Search, Map as MapIcon, LayoutGrid, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import LandingPage from './components/LandingPage';
import { DUMMY_REQUESTS } from './constants';

export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [requests, setRequests] = useState<AidRequest[]>([]);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [updates, setUpdates] = useState<FundUpdate[]>([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showForm, setShowForm] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<AidRequest | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [highlightedRequestId, setHighlightedRequestId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
        if (userDoc.exists()) {
          setUser(userDoc.data() as UserProfile);
        } else {
          const newUser: UserProfile = {
            uid: firebaseUser.uid,
            email: firebaseUser.email || '',
            displayName: firebaseUser.displayName || 'Anonymous User',
            role: 'donor', // Default role
            createdAt: new Date().toISOString(),
            skills: ['General Help', 'Coordination']
          };
          await setDoc(doc(db, 'users', firebaseUser.uid), newUser);
          setUser(newUser);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const q = query(collection(db, 'aidRequests'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as AidRequest));
      if (data.length === 0) {
        setRequests(DUMMY_REQUESTS);
      } else {
        setRequests(data);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!selectedRequest) return;
    
    const donationsUnsubscribe = onSnapshot(
      query(collection(db, `aidRequests/${selectedRequest.id}/donations`), orderBy('timestamp', 'desc')),
      (snapshot) => {
        setDonations(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Donation)));
      }
    );

    const updatesUnsubscribe = onSnapshot(
      query(collection(db, `aidRequests/${selectedRequest.id}/updates`), orderBy('timestamp', 'desc')),
      (snapshot) => {
        setUpdates(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as FundUpdate)));
      }
    );

    return () => {
      donationsUnsubscribe();
      updatesUnsubscribe();
    };
  }, [selectedRequest]);

  const handleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Sign In Error:", error);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setActiveTab('dashboard');
  };

  const handleSubmitRequest = async (data: any) => {
    if (!user) return;

    // AI Analysis
    const aiResponse = await fetch('/api/analyze-request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const aiData = await aiResponse.json();

    const newRequest = {
      ...data,
      raisedAmount: 0,
      status: 'active',
      trustScore: aiData.trustScore || 50,
      trustBadge: aiData.trustBadge || 'Risky',
      aiAnalysis: aiData.aiAnalysis || 'Analysis pending...',
      authorUid: user.uid,
      authorName: user.displayName,
      createdAt: new Date().toISOString()
    };

    await addDoc(collection(db, 'aidRequests'), newRequest);
  };

  const handleDonate = async (amount: number) => {
    if (!user || !selectedRequest) return;

    const donation = {
      requestId: selectedRequest.id,
      donorUid: user.uid,
      donorName: user.displayName,
      amount,
      timestamp: new Date().toISOString()
    };

    await addDoc(collection(db, `aidRequests/${selectedRequest.id}/donations`), donation);
    await updateDoc(doc(db, 'aidRequests', selectedRequest.id), {
      raisedAmount: selectedRequest.raisedAmount + amount
    });
    
    // Refresh selected request state
    setSelectedRequest(prev => prev ? { ...prev, raisedAmount: prev.raisedAmount + amount } : null);
  };

  const handleAddUpdate = async (amount: number, purpose: string) => {
    if (!user || !selectedRequest) return;

    const update = {
      requestId: selectedRequest.id,
      amountUsed: amount,
      purpose,
      timestamp: new Date().toISOString()
    };

    await addDoc(collection(db, `aidRequests/${selectedRequest.id}/updates`), update);
  };

  const handleHelpNow = (requestId: string) => {
    const request = requests.find(r => r.id === requestId);
    if (!request) return;

    setActiveTab('requests');
    setHighlightedRequestId(requestId);
    setSelectedRequest(request);
    
    // Smooth scroll to the element
    setTimeout(() => {
      const element = document.getElementById(`request-${requestId}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Clear highlight after some time
        setTimeout(() => {
          setHighlightedRequestId(null);
        }, 5000);
      }
    }, 100);
  };

  const filteredRequests = requests.filter(r => 
    r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-[#002147] animate-spin mx-auto mb-4" />
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Initializing TrustAid+ Network</p>
        </div>
      </div>
    );
  }

  if (showLanding) {
    return (
      <LandingPage 
        onGetStarted={() => setShowLanding(false)} 
        onExplore={() => {
          setShowLanding(false);
          setActiveTab('requests');
        }} 
      />
    );
  }

  return (
    <Layout 
      user={user} 
      onSignOut={handleSignOut} 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
    >
      <AnimatePresence mode="wait">
        {activeTab === 'dashboard' && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <Dashboard 
              requests={requests} 
              donations={donations} 
              onHelpNow={handleHelpNow}
            />
          </motion.div>
        )}

        {activeTab === 'requests' && (
          <motion.div
            key="requests"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search by title, category, or location..."
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-[#002147] outline-none transition-all"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <div className="flex bg-slate-100 p-1 rounded-lg mr-2">
                  <button 
                    onClick={() => setViewMode('grid')}
                    className={cn("p-2 rounded-md transition-all", viewMode === 'grid' ? "bg-white shadow-sm text-[#002147]" : "text-slate-400")}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setViewMode('map')}
                    className={cn("p-2 rounded-md transition-all", viewMode === 'map' ? "bg-white shadow-sm text-[#002147]" : "text-slate-400")}
                  >
                    <MapIcon className="w-4 h-4" />
                  </button>
                </div>
                {user ? (
                  <button 
                    onClick={() => setShowForm(true)}
                    className="flex items-center gap-2 bg-[#002147] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#003366] transition-all shadow-lg"
                  >
                    <Plus className="w-5 h-5" /> New Request
                  </button>
                ) : (
                  <button 
                    onClick={handleSignIn}
                    className="flex items-center gap-2 bg-[#FF9933] text-[#002147] px-6 py-3 rounded-xl font-bold hover:bg-[#e68a2e] transition-all shadow-lg"
                  >
                    <LogIn className="w-5 h-5" /> Sign In to Request
                  </button>
                )}
              </div>
            </div>

            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredRequests.map((request) => (
                  <AidCard 
                    key={request.id} 
                    request={request} 
                    onClick={setSelectedRequest} 
                    highlighted={highlightedRequestId === request.id}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm h-[600px] flex items-center justify-center text-slate-400">
                <div className="text-center">
                  <MapIcon className="w-16 h-16 mx-auto mb-4 opacity-20" />
                  <p className="font-bold uppercase tracking-widest text-xs">Interactive Map View</p>
                  <p className="text-[10px] mt-2">Map integration requires valid API key. Showing grid view for now.</p>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'volunteer' && user?.role === 'volunteer' && (
          <motion.div
            key="volunteer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <VolunteerMatching user={user} requests={requests} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modals */}
      <AnimatePresence>
        {highlightedRequestId && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-24 left-1/2 z-50 bg-red-600 text-white px-6 py-3 rounded-full shadow-2xl font-bold flex items-center gap-3 border-2 border-white/20 backdrop-blur-md"
          >
            <AlertCircle className="w-5 h-5 animate-pulse" />
            <span>You are supporting an urgent case</span>
          </motion.div>
        )}
        {showForm && (
          <AidForm 
            onClose={() => setShowForm(false)} 
            onSubmit={handleSubmitRequest} 
          />
        )}
        {selectedRequest && (
          <AidDetails 
            request={selectedRequest}
            donations={donations}
            updates={updates}
            onClose={() => setSelectedRequest(null)}
            onDonate={handleDonate}
            onAddUpdate={handleAddUpdate}
            currentUserRole={user?.role || 'viewer'}
            isAuthor={user?.uid === selectedRequest.authorUid}
          />
        )}
      </AnimatePresence>

      {/* Auth Prompt for Guests */}
      {!user && activeTab !== 'dashboard' && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40">
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            className="bg-[#002147] text-white px-8 py-4 rounded-2xl shadow-2xl border-t-4 border-[#FF9933] flex items-center gap-6"
          >
            <p className="text-sm font-medium">Sign in to donate, volunteer, or create requests.</p>
            <button 
              onClick={handleSignIn}
              className="bg-[#FF9933] text-[#002147] px-6 py-2 rounded-xl font-bold hover:bg-[#e68a2e] transition-all"
            >
              Sign In
            </button>
          </motion.div>
        </div>
      )}
    </Layout>
  );
}
