/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { KanbanBoard } from './components/KanbanBoard';
import { mockProject } from './data/mockData';
import { LayoutDashboard, Settings, UserCircle, Bell, Plus, Search } from 'lucide-react';

export default function App() {
  return (
    <div className="flex h-screen w-full bg-[#0a0a1a] text-slate-200 flex-col font-sans relative overflow-hidden">
      <div className="absolute inset-0 mesh-bg pointer-events-none z-0"></div>
      
      <header className="h-20 border-b border-white/5 glass flex items-center justify-between px-8 shrink-0 z-10">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-500 p-2 rounded-xl text-white shadow-lg shadow-indigo-500/20">
            <LayoutDashboard className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-semibold text-slate-200 text-xl tracking-tight">轻量级项目协作</h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest leading-none mt-1">Hermes Alpha 项目</p>
          </div>
          <span className="px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider text-indigo-300 bg-indigo-500/20 border border-indigo-500/30 rounded-md ml-2">智能体驱动</span>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center glass px-4 py-2 rounded-full border border-teal-500/30 text-teal-300 text-sm hidden sm:flex">
             <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse mr-2"></span>
             Hermes Agent: 在线运转中
          </div>
          <button className="text-slate-400 hover:text-slate-200 transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <button className="text-slate-400 hover:text-slate-200 transition-colors">
            <Settings className="w-5 h-5" />
          </button>
          <div className="w-px h-6 bg-white/10"></div>
          <button className="flex items-center justify-center w-8 h-8 rounded-full border border-indigo-500/30 p-0.5 hover:bg-white/5 transition-colors">
            <UserCircle className="w-full h-full text-slate-400" />
          </button>
        </div>
      </header>
      
      <main className="flex-1 flex flex-col overflow-hidden z-10">
        <div className="px-8 py-6 shrink-0">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-200">{mockProject.name}</h2>
              <p className="text-slate-400 mt-1 max-w-2xl text-sm">{mockProject.description}</p>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                   type="text" 
                   placeholder="搜索任务..." 
                   className="pl-9 pr-4 py-2 border border-white/10 rounded-lg text-sm bg-white/5 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 w-64 shadow-sm placeholder:text-slate-500 outline-none transition-all focus:bg-white/10"
                />
              </div>
              <button className="bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/30 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors border border-indigo-500/50">
                <Plus className="w-4 h-4" />
                新建任务
              </button>
            </div>
          </div>
        </div>
        
        <div className="px-6 flex-1 overflow-hidden pb-4">
           <KanbanBoard />
        </div>
      </main>
    </div>
  );
}
