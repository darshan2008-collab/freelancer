'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  DollarSign,
  TrendingUp,
  Receipt,
  Download,
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  ArrowDownLeft,
  Filter,
  Eye,
  FileText
} from 'lucide-react';
import { Transaction } from '@/types';

export default function EarningsPage() {
  const { transactions, currentUser } = useApp();
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);
  const [payoutSuccess, setPayoutSuccess] = useState(false);

  const totalEarnings = 84200;
  const inEscrow = 7000;
  const availablePayout = 2850;

  const handleWithdraw = () => {
    setPayoutSuccess(true);
    setTimeout(() => setPayoutSuccess(false), 3000);
  };

  return (
    <div className="bg-[#F6F5FF]/50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172033]">
              Payments, Escrow & Earnings
            </h1>
            <p className="text-xs sm:text-sm text-[#737B91] mt-1">
              Institutional escrow ledger, transparent 5% platform fee accounting, and automated invoice generation.
            </p>
          </div>

          <button
            onClick={handleWithdraw}
            className="px-6 py-3 rounded-2xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold shadow-md shadow-[#5665F5]/25 flex items-center gap-2 self-start sm:self-auto cursor-pointer"
          >
            <CreditCard className="w-4 h-4" />
            <span>Withdraw Available Funds</span>
          </button>
        </div>

        {payoutSuccess && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Withdrawal of ₹2,35,000 initiated via Bank Transfer / UPI. Funds will arrive in 1-2 business days.</span>
          </div>
        )}

        {/* 3 Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-[#E9EAF2] shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-[#737B91]">Available Balance</span>
              <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <ArrowDownLeft className="w-4 h-4" />
              </span>
            </div>
            <div className="text-3xl font-black text-[#172033]">
              ₹{availablePayout.toLocaleString('en-IN')}
            </div>
            <p className="text-xs text-[#737B91] mt-1">Ready for immediate Indian Bank / UPI payout</p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#E9EAF2] shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-[#737B91]">Pending Milestones</span>
              <span className="w-8 h-8 rounded-xl bg-[#5665F5]/10 text-[#5665F5] flex items-center justify-center font-bold">
                <ShieldCheck className="w-4 h-4" />
              </span>
            </div>
            <div className="text-3xl font-black text-[#5665F5]">
              ₹{inEscrow.toLocaleString('en-IN')}
            </div>
            <p className="text-xs text-[#737B91] mt-1">Will be released upon milestone completion</p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#E9EAF2] shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-[#737B91]">Total Project Volume</span>
              <span className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                <TrendingUp className="w-4 h-4" />
              </span>
            </div>
            <div className="text-3xl font-black text-[#172033]">
              ₹{totalEarnings.toLocaleString('en-IN')}
            </div>
            <p className="text-xs text-[#737B91] mt-1">All transactions settled in ₹ INR</p>
          </div>
        </div>

        {/* Transaction Ledger Table */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-[#172033]">Transaction History & Invoices</h3>
              <p className="text-xs text-[#737B91]">Full ledger of escrow deposits, milestone releases, and 5% service fees</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F6F5FF] text-[#172033] font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4 rounded-l-xl">Invoice #</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Description</th>
                  <th className="py-3 px-4">Recipient / Payer</th>
                  <th className="py-3 px-4 text-right">Gross</th>
                  <th className="py-3 px-4 text-right">Fee (5%)</th>
                  <th className="py-3 px-4 text-right">Net Amount</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 rounded-r-xl text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9EAF2]">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-[#F6F5FF]/50 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-[#5665F5]">
                      {tx.invoiceNumber}
                    </td>
                    <td className="py-3.5 px-4 text-[#737B91]">{tx.date}</td>
                    <td className="py-3.5 px-4 font-semibold text-[#172033]">
                      {tx.description}
                    </td>
                    <td className="py-3.5 px-4 text-[#737B91]">{tx.recipientOrPayer}</td>
                    <td className="py-3.5 px-4 text-right font-bold text-[#172033]">
                      ₹{tx.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 text-right text-rose-500 font-semibold">
                      -₹{tx.platformFee.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 text-right font-black text-emerald-600">
                      ₹{tx.netAmount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 uppercase">
                        {tx.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <button
                        onClick={() => setSelectedTx(tx)}
                        className="px-2.5 py-1 rounded-lg bg-[#F6F5FF] hover:bg-[#5665F5] text-[#5665F5] hover:text-white font-semibold text-[11px] transition-colors"
                      >
                        View Invoice
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Invoice Generator Modal */}
      {selectedTx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-[#E9EAF2] p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#E9EAF2]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#5665F5] text-white flex items-center justify-center font-bold">
                  D
                </div>
                <span className="font-extrabold text-base text-[#172033]">DevSphere Invoice</span>
              </div>
              <button onClick={() => setSelectedTx(null)} className="text-gray-400 hover:text-gray-600">
                ✕
              </button>
            </div>

            <div className="flex justify-between text-xs">
              <div>
                <span className="text-[#737B91] block">Invoice Number:</span>
                <strong className="text-sm text-[#172033] font-mono">{selectedTx.invoiceNumber}</strong>
                <span className="text-[#737B91] block mt-2">Issue Date:</span>
                <strong className="text-[#172033]">{selectedTx.date}</strong>
              </div>

              <div className="text-right">
                <span className="text-[#737B91] block">Billed To / Payer:</span>
                <strong className="text-sm text-[#172033]">{selectedTx.recipientOrPayer}</strong>
                <span className="text-[#737B91] block mt-1">Platform Tax ID: EU82910398</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#F6F5FF] border border-[#E9EAF2] space-y-2 text-xs">
              <div className="flex justify-between font-semibold text-[#172033]">
                <span>{selectedTx.description}</span>
                <span>₹{selectedTx.amount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-[#737B91]">
                <span>Service Fee</span>
                <span>-₹{selectedTx.platformFee.toLocaleString('en-IN')}</span>
              </div>
              <div className="pt-2 border-t border-[#E9EAF2] flex justify-between font-black text-sm text-[#172033]">
                <span>Total Net Disbursed:</span>
                <span className="text-emerald-600">₹{selectedTx.netAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setSelectedTx(null)}
                className="px-4 py-2 border rounded-xl text-xs text-gray-600"
              >
                Close
              </button>
              <button
                onClick={() => {
                  alert(`Downloading official PDF for ${selectedTx.invoiceNumber}...`);
                  setSelectedTx(null);
                }}
                className="px-6 py-2 bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
