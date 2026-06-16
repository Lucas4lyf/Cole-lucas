import React from 'react';
import { Smartphone, HardHat, ShieldCheck, Heart, Info, ArrowUpRight, Award } from 'lucide-react';
import { Persona } from '../types';
import { PERSONAS } from '../data/products';

interface PersonaSelectorProps {
  activePersonaId: string;
  onSelectPersona: (id: 'spec_hunter' | 'ecosystem_builder' | 'enterprise_buyer') => void;
  conversionMultiplier: number;
}

export default function PersonaSelector({
  activePersonaId,
  onSelectPersona,
  conversionMultiplier,
}: PersonaSelectorProps) {
  return (
    <div className="bg-white border-b border-slate-100 text-slate-900 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-blue-600"></span>
              <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase font-bold">
                Samsung Hyper-Personalization Sandbox
              </span>
            </div>
            <h2 className="text-sm font-bold text-slate-900 mt-0.5">
              Select a Buyer Profile to Simulate Dynamic Conversion-Engine Adaptation:
            </h2>
          </div>

          {/* Profile Quick Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {PERSONAS.map((p) => {
              const isActive = p.id === activePersonaId;
              return (
                <button
                  key={p.id}
                  id={`persona-btn-${p.id}`}
                  onClick={() => onSelectPersona(p.id as any)}
                  className={`relative flex items-center gap-2.5 rounded-xl p-2.5 text-left border transition-all ${
                    isActive
                      ? 'bg-blue-50/50 border-blue-600 text-slate-900 shadow-sm'
                      : 'bg-white border-slate-100 text-slate-500 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className={`p-1.5 rounded-lg ${isActive ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                    {p.id === 'spec_hunter' ? (
                      <Smartphone className="h-4 w-4" />
                    ) : p.id === 'ecosystem_builder' ? (
                      <Heart className="h-4 w-4" />
                    ) : (
                      <ShieldCheck className="h-4 w-4" />
                    )}
                  </div>
                  <div>
                    <div className="text-xs font-bold font-sans text-slate-900">{p.name}</div>
                    <div className="text-[10px] text-slate-400 leading-tight line-clamp-1">{p.tagline}</div>
                  </div>
                  {isActive && (
                    <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic description of the personalization adjustments */}
        <div className="mt-4 border-t border-slate-100 pt-3 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2 max-w-2xl bg-slate-50 rounded-xl p-3 border border-slate-100">
            <Info className="h-4 w-4 text-blue-600 flex-shrink-0" />
            <span>
              {activePersonaId === 'spec_hunter' && (
                <>
                  <strong>Spec Hunter Mode Active:</strong> +15% conversion multiplier. Displays side-by-side specifications comparison matrices and active Trade-In rebate incentives instantly sub-totaled.
                </>
              )}
              {activePersonaId === 'ecosystem_builder' && (
                <>
                  <strong>Ecosystem Builder Mode Active:</strong> +25% conversion multiplier. Dynamically generates smart cross-category bundles and smart device pairing discounts in the primary screen.
                </>
              )}
              {activePersonaId === 'enterprise_buyer' && (
                <>
                  <strong>Enterprise Mode Active:</strong> Focus shifts to corporate procurement. Renders military-grade Knox security specs, dynamic whitepaper downloads, and lead RFP contact blocks.
                </>
              )}
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[10px] bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100 text-slate-600">
            <Award className="h-4 w-4 text-emerald-650" />
            <span>
              CURRENT CONVERSION MULTIPLIER:{' '}
              <strong className="text-emerald-700 tracking-wider">
                {(conversionMultiplier * 100).toFixed(0)}%
              </strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
