import React, { useState } from 'react';
import { 
  GraduationCap, Mail, Bell, Check, AlertCircle, Sparkles, 
  LayoutDashboard, Search, FileText, Settings, ChevronDown, Award, User 
} from 'lucide-react';
import { AppNotification, StudentProfile } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  gmailConnected: boolean;
  gmailAddress: string;
  onConnectGmail: () => void;
  onDisconnectGmail: () => void;
  notifications: AppNotification[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  profile: StudentProfile;
  children: React.ReactNode;
  onBrandClick?: () => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  gmailConnected,
  gmailAddress,
  onConnectGmail,
  onDisconnectGmail,
  notifications,
  onMarkRead,
  onMarkAllRead,
  profile,
  children,
  onBrandClick
}: NavbarProps) {
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const unreadCount = notifications.filter(n => !n.isRead).length;

  const initials = `${profile.firstName?.[0] || 'F'}${profile.lastName?.[0] || 'S'}`.toUpperCase();

  return (
    <div className="flex h-screen w-screen bg-[#070A13] overflow-hidden font-sans text-slate-100 relative">
      
      {/* Dynamic flowing liquid orbs in background */}
      <div className="liquid-bg-container">
        <div className="liquid-orb-1 -top-48 -left-48" />
        <div className="liquid-orb-2 bottom-1/4 -right-24" />
        <div className="liquid-orb-3 top-1/3 left-1/4" />
      </div>

      {/* 1. Sidebar Panel (Left) - hidden on mobile, flexing on md and above */}
      <aside className="w-64 glass-sidebar border-r border-white/5 flex flex-col shrink-0 md:flex hidden z-10">
        {/* Brand Block */}
        <div 
          onClick={onBrandClick}
          className="p-6 mb-8 cursor-pointer group hover:bg-white/5 transition-colors"
          title="Return to Landing Page"
        >
          <div className="flex items-center gap-3 text-white font-bold text-xl tracking-tight">
            <div className="w-8.5 h-8.5 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform shrink-0">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-slate-100 font-extrabold text-base tracking-tight leading-none">UniApply</span>
              <span className="text-[9px] text-blue-400 uppercase font-bold tracking-widest font-mono mt-1">Portal Dashboard</span>
            </div>
          </div>
        </div>

        {/* Sidebar Nav */}
        <nav className="flex-1 px-4 space-y-1">
          {[
            { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
            { id: 'programs', label: 'Explore Programs', icon: Search },
            { id: 'scholarships', label: 'Scholarships Finder', icon: Award },
            { id: 'documents', label: 'Document Vault', icon: FileText },
            { id: 'profile', label: 'Student Profile', icon: User },
            { id: 'settings', label: 'Gmail & AI Settings', icon: Settings }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg border text-sm font-medium transition-all duration-150 text-left cursor-pointer ${
                  isActive
                    ? 'bg-blue-600/25 text-blue-400 border-blue-500/20 font-semibold'
                    : 'text-slate-400 border-transparent hover:bg-white/5 hover:text-slate-200'
                }`}
              >
                {isActive ? (
                  <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                ) : (
                  <Icon className="w-4 h-4 shrink-0 text-slate-500" />
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Profile Card at Sidebar Bottom */}
        <div className="p-4 border-t border-white/5 bg-slate-950/40">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold text-white uppercase tracking-wider shrink-0">
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-white font-semibold truncate">
                {profile.firstName || profile.lastName ? `${profile.firstName} ${profile.lastName}`.trim() : 'Julian Schmidt'}
              </p>
              <p className="text-[9px] text-slate-400 uppercase tracking-widest font-mono mt-0.5 truncate">
                Student ID: {profile.gpa ? (profile.gpa * 2200).toFixed(0) : '8821'}
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. Main Space Container (Right) */}
      <div className="flex-1 flex flex-col h-full overflow-hidden z-10">
        
        {/* Top Header Row */}
        <header className="h-20 bg-slate-950/25 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-6 md:px-8 shrink-0">
          <div className="flex items-center gap-4 md:gap-8 min-w-0">
            {/* Mobile Brand Name (only visible if sidebar is hidden) */}
            <div 
              onClick={onBrandClick}
              className="flex md:hidden items-center gap-2 mr-2 shrink-0 cursor-pointer"
              title="Return to Landing Page"
            >
              <div className="w-7 h-7 bg-blue-600 rounded-md flex items-center justify-center text-white shadow-sm">
                <GraduationCap className="h-4 w-4" />
              </div>
              <span className="font-extrabold text-white text-sm tracking-tight">UniApply</span>
            </div>

            {/* Gmail Connection Status */}
            <div className="flex items-center min-w-0">
              {gmailConnected ? (
                <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full text-[11px] font-semibold text-green-400 min-w-0">
                  <div className="w-2 h-2 rounded-full bg-green-400 shrink-0 animate-pulse" />
                  <span className="truncate max-w-[120px] sm:max-w-[200px]">Gmail Linked: {gmailAddress}</span>
                </div>
              ) : (
                <button
                  onClick={onConnectGmail}
                  className="flex items-center gap-2 px-3 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/25 rounded-full text-[11px] font-semibold text-amber-300 transition-colors cursor-pointer"
                >
                  <div className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                  <span>Link Gmail Workspace</span>
                </button>
              )}
            </div>

            {/* Horizontal Divider */}
            <div className="h-6 w-px bg-white/10 hidden sm:block" />

            {/* Global Stats */}
            <div className="hidden sm:flex gap-4">
              <span className="text-xs text-slate-400 font-medium">
                Global Coverage: <span className="text-white font-bold">EU, North America, Asia</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick Navigation Action Shortcut */}
            {activeTab !== 'programs' && (
              <button
                onClick={() => setActiveTab('programs')}
                className="hidden sm:block px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded hover:bg-blue-700 transition-colors uppercase tracking-wider cursor-pointer shadow-lg shadow-blue-500/20"
              >
                New Application
              </button>
            )}

            {/* Notification Bell Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowNotifDropdown(!showNotifDropdown)}
                className="relative p-2 text-slate-300 hover:text-white hover:bg-white/5 rounded border border-white/10 transition-colors cursor-pointer"
              >
                <Bell className="h-4.5 w-4.5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 flex h-2 w-2 items-center justify-center rounded-full bg-blue-500 ring-1 ring-slate-900">
                  </span>
                )}
              </button>

              {showNotifDropdown && (
                <div className="absolute right-0 mt-2 w-80 rounded border border-white/10 bg-slate-900 p-2 shadow-2xl z-50">
                  <div className="flex items-center justify-between border-b border-white/5 px-3 py-2">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Recent Notifications</span>
                    {unreadCount > 0 && (
                      <button
                        onClick={() => {
                          onMarkAllRead();
                          setShowNotifDropdown(false);
                        }}
                        className="text-[10px] font-bold text-blue-400 hover:underline uppercase tracking-wider"
                      >
                        Clear All
                      </button>
                    )}
                  </div>
                  <div className="max-h-64 overflow-y-auto mt-1 space-y-1">
                    {notifications.length === 0 ? (
                      <div className="py-8 text-center text-xs text-slate-500">No active notifications.</div>
                    ) : (
                      notifications.map(n => (
                        <div
                          key={n.id}
                          onClick={() => onMarkRead(n.id)}
                          className={`p-2 rounded text-left text-xs transition-colors cursor-pointer ${
                            n.isRead ? 'bg-transparent hover:bg-white/5' : 'bg-white/5 hover:bg-white/10 border-l-2 border-blue-500'
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            <div className="mt-0.5 shrink-0">
                              {n.type === 'success' && <Check className="h-3 w-3 text-emerald-400" />}
                              {n.type === 'warning' && <AlertCircle className="h-3 w-3 text-amber-400" />}
                              {n.type === 'error' && <AlertCircle className="h-3 w-3 text-red-400" />}
                              {n.type === 'info' && <AlertCircle className="h-3 w-3 text-blue-400" />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-bold text-slate-100 leading-tight">{n.title}</p>
                              <p className="text-slate-400 text-[10px] mt-0.5 leading-normal">{n.message}</p>
                              <span className="text-[9px] text-slate-500 mt-1 block">
                                {new Date(n.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Scrollable Work View Container */}
        <main className="flex-1 p-6 md:p-8 bg-transparent overflow-y-auto pb-24 md:pb-8 relative">
          {children}
        </main>
      </div>

      {/* Mobile Sticky Tab bar (only visible on mobile `md:hidden`) */}
      <div className="flex md:hidden fixed bottom-0 left-0 right-0 border-t border-white/5 bg-slate-950/80 backdrop-blur-md justify-around py-1.5 z-40">
        {[
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'programs', label: 'Explore', icon: Search },
          { id: 'scholarships', label: 'Scholarships', icon: Award },
          { id: 'documents', label: 'Vault', icon: FileText },
          { id: 'profile', label: 'Profile', icon: User },
          { id: 'settings', label: 'Settings', icon: Settings }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] font-bold rounded transition-colors ${
                isActive ? 'text-blue-400 bg-blue-500/10' : 'text-slate-400'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

