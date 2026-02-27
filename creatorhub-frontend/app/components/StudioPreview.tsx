"use client";

import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  TrendingUp, 
  Settings, 
  Bell, 
  DollarSign, 
  ArrowUpRight 
} from 'lucide-react';
import styles from './StudioPreview.module.css';

const StudioPreview = () => {
  // Mock data for the chart bars (percentage heights)
  const chartData = [40, 65, 50, 85, 70, 90, 100];

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        
        {/* Header Area */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black uppercase text-brand-charcoal">
            The Creator <span className="text-brand-yellow">Studio</span>
          </h2>
          <p className="mt-4 text-xl font-bold text-gray-500">
            Advanced analytics, simplified for your growth.
          </p>
        </div>

        {/* Dashboard Faked UI */}
        <div className="flex flex-col lg:flex-row max-w-6xl mx-auto min-h-[600px]">
          
          {/* Sidebar Navigation */}
          <div className={styles.sidebar}>
            <div className="p-3 bg-brand-yellow rounded-xl border-2 border-white mb-8">
              <LayoutDashboard className="text-brand-charcoal" />
            </div>
            <Users className="text-gray-500 hover:text-white cursor-pointer" />
            <TrendingUp className="text-gray-500 hover:text-white cursor-pointer" />
            <Settings className="text-gray-500 hover:text-white cursor-pointer" />
          </div>

          {/* Main Dashboard Content */}
          <div className="flex-1 bg-white border-t-4 border-r-4 border-b-4 border-brand-charcoal lg:rounded-tr-3xl lg:rounded-br-3xl overflow-hidden flex flex-col">
            
            {/* Top Bar */}
            <div className="border-b-4 border-brand-charcoal p-6 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="font-black uppercase tracking-tighter">Studio / Analytics</span>
              </div>
              <div className="flex gap-4">
                <div className="p-2 border-2 border-brand-charcoal rounded-lg">
                  <Bell size={20} />
                </div>
                <div className="w-10 h-10 bg-brand-yellow border-2 border-brand-charcoal rounded-full" />
              </div>
            </div>

            {/* Content Body */}
            <div className="p-8 space-y-8 overflow-y-auto">
              
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className={styles.statCard}>
                  <p className="text-xs font-black text-gray-400 uppercase mb-2">MRR (Revenue)</p>
                  <div className="flex items-end justify-between">
                    <h3 className="text-3xl font-black text-brand-charcoal">PKR 142k</h3>
                    <span className={styles.successBadge}>+12%</span>
                  </div>
                </div>

                <div className={styles.statCard}>
                  <p className="text-xs font-black text-gray-400 uppercase mb-2">Total Subscribers</p>
                  <div className="flex items-end justify-between">
                    <h3 className="text-3xl font-black text-brand-charcoal">2,840</h3>
                    <ArrowUpRight className="text-brand-success" size={24} />
                  </div>
                </div>

                <div className={styles.statCard}>
                  <p className="text-xs font-black text-gray-400 uppercase mb-2">Churn Rate</p>
                  <div className="flex items-end justify-between">
                    <h3 className="text-3xl font-black text-brand-charcoal">1.2%</h3>
                    <span className="text-[10px] font-bold text-brand-success uppercase">Ultra Low</span>
                  </div>
                </div>
              </div>

              {/* Main Growth Chart */}
              <div className="border-4 border-brand-charcoal rounded-2xl p-6 bg-white shadow-neubrutal-sm">
                <div className="flex justify-between items-center mb-8">
                  <h4 className="font-black uppercase text-lg">Subscriber Growth</h4>
                  <div className="flex gap-2">
                    <span className="w-3 h-3 bg-brand-yellow border-2 border-brand-charcoal" />
                    <span className="text-[10px] font-bold uppercase">Last 7 Days</span>
                  </div>
                </div>
                
                <div className="h-64 flex items-end justify-between gap-2 md:gap-4 border-b-4 border-brand-charcoal pb-1">
                  {chartData.map((height, i) => (
                    <div 
                      key={i} 
                      className={styles.chartBar} 
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
                
                <div className="flex justify-between mt-4">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                    <span key={day} className="text-[10px] font-bold text-gray-400 uppercase">{day}</span>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudioPreview;