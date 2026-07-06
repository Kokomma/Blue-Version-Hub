/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { DollarSign, ShieldAlert, TrendingUp, BarChart3, Landmark, ArrowRight } from "lucide-react";

export const FinanceModule: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in" id="finance-module-panel">
      {/* Title */}
      <div>
        <h2 className="text-2xl font-serif text-brand-blue font-bold tracking-tight">
          Commission Financial & Revenue Ledger
        </h2>
        <p className="text-xs text-brand-muted mt-1">
          Market settlement accounting, licensing fee collections, and operator utility audits ledger.
        </p>
      </div>

      {/* Under Construction Announcement banner */}
      <div className="bg-brand-surface p-8 rounded-[4px] border border-brand-border flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold text-brand-gold font-mono tracking-widest uppercase bg-amber-50 border border-brand-gold/10 px-2 py-0.5 rounded">
            Module 5 State: Spec Engineering & Development
          </span>
          <h1 className="text-2xl font-serif text-brand-blue font-bold tracking-tight mt-2.5">
            Institutional Market Ledger Under Construction
          </h1>
          <p className="text-xs text-brand-muted mt-1.5 max-w-xl leading-relaxed">
            In compliance with the Niger State Power Sector Law 2024 and federal unbundling guidelines, this specialized billing, licensing remittance, and utility fee auditing dashboard is being engineered in collaboration with the State Treasury.
          </p>
        </div>
        <div className="w-16 h-16 bg-[#F7F6F2] rounded-[4px] border border-brand-border flex items-center justify-center shrink-0">
          <Landmark className="w-8 h-8 text-brand-blue" />
        </div>
      </div>

      {/* Engineering Spec Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white p-6 rounded-[4px] border border-brand-border space-y-3">
          <div className="w-10 h-10 bg-[#F7F6F2] rounded-[4px] flex items-center justify-center">
            <DollarSign className="w-5 h-5 text-brand-blue" />
          </div>
          <h3 className="text-sm font-bold text-brand-ink uppercase font-mono tracking-wider">
            1. Operator License Collections
          </h3>
          <p className="text-xs text-brand-muted leading-relaxed">
            Integrated payment channels for mini-grid development license processing fees, grid access tariffs, and state hydro concession remittances.
          </p>
        </div>

        <div className="bg-white p-6 rounded-[4px] border border-brand-border space-y-3">
          <div className="w-10 h-10 bg-[#F7F6F2] rounded-[4px] flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-brand-blue" />
          </div>
          <h3 className="text-sm font-bold text-brand-ink uppercase font-mono tracking-wider">
            2. DisCo Market Settlements
          </h3>
          <p className="text-xs text-brand-muted leading-relaxed">
            State-level utility collection monitoring, metering escrow audits, and financial compliance tracking for the Abuja Electricity Distribution Company (AEDC) state operations.
          </p>
        </div>

        <div className="bg-white p-6 rounded-[4px] border border-brand-border space-y-3">
          <div className="w-10 h-10 bg-[#F7F6F2] rounded-[4px] flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-brand-blue" />
          </div>
          <h3 className="text-sm font-bold text-brand-ink uppercase font-mono tracking-wider">
            3. Regulatory Penalties & Audits
          </h3>
          <p className="text-xs text-brand-muted leading-relaxed">
            Automated monitoring of bill-capping penalty citations, unmetered consumer compensation tracking, and audit-compliant reporting ledgers.
          </p>
        </div>

      </div>

      {/* Spec details card */}
      <div className="bg-white p-6 rounded-[4px] border border-brand-border space-y-4">
        <h4 className="text-base font-serif font-bold text-brand-ink border-b border-brand-border pb-2">
          Regulatory Financial Integrity Guidelines
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-brand-muted leading-relaxed">
          <div className="space-y-2">
            <p>
              <strong className="text-brand-ink">Section 44 Accountability:</strong> Under current state legislations, all operator licensing levies and regulatory surcharges are channeled directly to the Niger State Electricity Regulatory Escrow Account for transparent grid development.
            </p>
          </div>
          <div className="space-y-2">
            <p>
              <strong className="text-brand-ink">Audit Verification:</strong> Financial transactions, penalty allocations, and compliance parameters will support double-entry accounting ledgers and secure programmatic audit logs for legislative reviews.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
