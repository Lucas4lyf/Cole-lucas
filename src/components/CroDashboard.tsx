import React, { useState } from 'react';
import { Eye, TrendingUp, BarChart3, Radio, RefreshCw, Settings2, Play, Users, CheckCircle, Percent, Check } from 'lucide-react';
import { AbTest, FunnelData } from '../types';

interface CroDashboardProps {
  activeTests: AbTest[];
  onToggleTestVariant: (testId: string, variantId: string) => void;
  showHeatmaps: boolean;
  onToggleHeatmap: (state: boolean) => void;
  simulatedConversions: number;
  onTriggerEvent: (category: string, action: string, label: string) => void;
  eventLogs: { timestamp: string; category: string; action: string; label: string }[];
  onClearLogs: () => void;
}

export default function CroDashboard({
  activeTests,
  onToggleTestVariant,
  showHeatmaps,
  onToggleHeatmap,
  simulatedConversions,
  onTriggerEvent,
  eventLogs,
  onClearLogs,
}: CroDashboardProps) {
  const [activeTab, setActiveTab] = useState<'analytics' | 'experiments' | 'terminal'>('analytics');

  // Realistic Funnel Performance Data
  const funnelSteps: FunnelData[] = [
    { stage: '1. Landing Views', visitors: 145000, conversionRate: 100 },
    { stage: '2. Configurator Engagement', visitors: 98000, conversionRate: 67.5 },
    { stage: '3. Trade-In Action', visitors: 54000, conversionRate: 37.2 },
    { stage: '4. Add to Cart', visitors: 18200, conversionRate: 12.5 },
    { stage: '5. Guest Checkout Opened', visitors: 11000, conversionRate: 7.5 },
    { stage: '6. Payment Authorized', visitors: 5800, conversionRate: 4.0 }
  ];

  return (
    <div className="bg-white border-t border-slate-100 text-slate-900 p-6 shadow-[0_-4px_24px_rgba(0,0,0,0.02)] relative overflow-hidden mt-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.02),transparent)] pointer-events-none"></div>

      <div className="mx-auto max-w-7xl relative z-10 space-y-6">
        
        {/* Banner Title */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse"></span>
              <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase font-bold">
                Samsung CRO Optimization Workspace
              </span>
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 mt-0.5 font-sans flex items-center gap-2 tracking-tight">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              Conversion Diagnostics, Heatmaps & A/B Test Matrix
            </h3>
          </div>

          {/* Tab quick selector */}
          <div className="flex items-center gap-1.5 bg-slate-50 p-1 rounded-xl border border-slate-150">
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'analytics' ? 'bg-white text-slate-900 shadow-sm border border-slate-100' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Conversion Funnel
            </button>
            <button
              onClick={() => setActiveTab('experiments')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'experiments' ? 'bg-white text-slate-900 shadow-sm border border-slate-100' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              A/B Experiments
            </button>
            <button
              onClick={() => setActiveTab('terminal')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'terminal' ? 'bg-white text-slate-900 shadow-sm border border-slate-100' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Live Telemetry Log
            </button>
          </div>
        </div>

        {/* TAB 1: CONVERSION FUNNEL & HEATMAP CONFIG */}
        {activeTab === 'analytics' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Heatmap controller column (4 cols) */}
            <div className="lg:col-span-4 bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4 text-blue-600" />
                <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-widest">
                  Visual Heatmap Overlay
                </h4>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Render translucent Hotjar-style click density mappings over the active PDP page elements. This analyzes scroll metrics and CTA focus.
              </p>

              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-100">
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">Enable Clarity Mapping</span>
                    <span className="text-[10px] text-slate-400 block">Highlights CTR hotspots</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      id="heatmap-toggle-switch"
                      checked={showHeatmaps}
                      onChange={(e) => {
                        onToggleHeatmap(e.target.checked);
                        onTriggerEvent('CRO', 'Toggle Heatmap Overlay', e.target.checked.toString());
                      }}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>

              {/* Heatmap legend indicator */}
              {showHeatmaps && (
                <div className="p-3 bg-amber-50/50 border border-amber-200 rounded-xl space-y-2 animate-in fade-in duration-200">
                  <div className="text-[9px] font-mono font-bold text-amber-700 uppercase tracking-wider">
                    MAPPED COLD-TO-HOT METRIC
                  </div>
                  <div className="h-1.5 w-full rounded bg-gradient-to-r from-blue-500 via-yellow-400 to-red-550"></div>
                  <div className="flex justify-between text-[9px] text-slate-405 text-slate-500 font-medium">
                    <span>10% Low Density</span>
                    <span>90% High Traffic CTR</span>
                  </div>
                </div>
              )}
            </div>

            {/* Funnel Drops Visualisation (8 cols) */}
            <div className="lg:col-span-8 bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-5">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-emerald-600" />
                  <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-widest">
                    E-Commerce Funnel Drop-off Statistics (Realtime)
                  </h4>
                </div>
                <div className="text-[10px] bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Average CR: 4.0%
                </div>
              </div>

              {/* Simulated Funnel Vectors using pristine HTML bars */}
              <div className="space-y-4">
                {funnelSteps.map((step, idx) => {
                  const percentWidth = step.conversionRate;
                  return (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="font-bold text-slate-800">{step.stage}</span>
                        <div className="space-x-3">
                          <span className="text-slate-400">
                            {step.visitors.toLocaleString()} visitors
                          </span>
                          <span className="text-blue-600 font-bold">
                            {step.conversionRate.toFixed(1)}% Conversion
                          </span>
                        </div>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-150">
                        <div
                          className="h-full bg-blue-650 bg-blue-600 rounded-full transition-all duration-500"
                          style={{ width: `${percentWidth}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="text-[10px] text-slate-400 italic mt-2">
                *Funnel tracking metrics are accumulated across active devices. Upgrade actions have a massive impact on Step 3 conversions.
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: ACTIVE A/B TEST MATRIX */}
        {activeTab === 'experiments' && (
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-6">
            <div className="flex justify-between items-center border-b border-slate-150 pb-3">
              <div className="flex items-center gap-2">
                <Settings2 className="h-4 w-4 text-indigo-600" />
                <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-widest">
                  Active A/B Test Variations Selector
                </h4>
              </div>
              <span className="text-xs text-slate-500 font-medium">
                Toggling variants changes H1 & button visual attributes instantaneously.
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeTests.map((test) => {
                return (
                  <div key={test.id} className="bg-white border border-slate-150 p-4 rounded-xl space-y-3 shadow-xs">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[9px] font-mono font-bold text-indigo-600 uppercase tracking-wide">
                          Test Scope: {test.id.toUpperCase()}
                        </span>
                        <h5 className="text-xs font-bold text-slate-800 mt-0.5 uppercase tracking-wider">
                          {test.name}
                        </h5>
                      </div>
                      <span className="bg-slate-50 border border-slate-150 px-2 py-0.5 rounded text-[10px] font-semibold text-slate-500 uppercase tracking-tight">
                        Active Code
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 leading-relaxed">
                      {test.description}
                    </p>

                    <div className="grid grid-cols-2 gap-2 pt-2">
                      {test.variants.map((v) => {
                        const isMainActive = v.id === test.activeVariantId;
                        return (
                          <button
                            key={v.id}
                            id={`ab-variant-${test.id}-${v.id}`}
                            onClick={() => {
                              onToggleTestVariant(test.id, v.id);
                              onTriggerEvent('A/B Test', 'Toggle Variant', `${test.id} -> ${v.id}`);
                            }}
                            className={`p-2.5 rounded-lg border text-left text-xs transition-all flex flex-col justify-between ${
                              isMainActive
                                ? 'border-blue-600 bg-blue-50/40 text-blue-900 font-bold'
                                : 'border-slate-205 border-slate-200 bg-white text-slate-550 hover:border-slate-350 hover:text-slate-800'
                            }`}
                          >
                            <span className="font-bold flex items-center gap-1">
                              {isMainActive && <Check className="h-3.5 w-3.5 text-blue-605 text-blue-600" />}
                              Variant {v.label}
                            </span>
                            <span className={`text-[9px] mt-1.5 ${v.conversionEffect >= 1.0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                              CR Modifier: {(v.conversionEffect * 100).toFixed(0)}%
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: REALTIME TELEMETRY LOGS */}
        {activeTab === 'terminal' && (
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-150 pb-3">
              <div className="flex items-center gap-2">
                <Radio className="h-4 w-4 text-blue-600" />
                <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-widest">
                  Clarity Event Stream & User Interaction Logs
                </h4>
              </div>
              <button
                onClick={onClearLogs}
                className="text-[10px] font-bold text-slate-600 hover:text-slate-900 border border-slate-200 bg-white hover:bg-slate-50 rounded p-1"
              >
                Clear Stream
              </button>
            </div>

            <div className="bg-slate-950 rounded-xl max-h-52 overflow-y-auto p-4 border border-slate-800 font-mono text-[11px] text-slate-300 space-y-1.5 scrollbar-thin">
              {eventLogs.length === 0 ? (
                <div className="text-center py-8 text-slate-505 text-slate-500 italic">
                  No interactions recorded yet. Click colors, toggle trade-in options or adjust CTAs to stream event payloads.
                </div>
              ) : (
                eventLogs.map((log, idx) => (
                  <div key={idx} className="flex gap-2 items-start hover:bg-slate-900/55 p-1 rounded transition-colors">
                    <span className="text-slate-500 font-medium">[{log.timestamp}]</span>
                    <span className="text-emerald-400 uppercase font-bold text-[9px] tracking-wide bg-emerald-900/20 px-1 py-0.5 rounded">
                      {log.category}
                    </span>
                    <span className="text-blue-400 font-extrabold">{log.action}:</span>
                    <span className="text-slate-300 truncate">{log.label}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
