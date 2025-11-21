import React from 'react';
import { MOCK_TRANSACTIONS } from '../constants';
import { UserRole } from '../types';
import { Download, CreditCard, AlertCircle, CheckCircle } from 'lucide-react';

interface FinanceProps {
  userRole: UserRole;
}

export const Finance: React.FC<FinanceProps> = ({ userRole }) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Financial Center</h1>
          <p className="text-slate-500">Manage tuition fees, payments, and invoices.</p>
        </div>
        <button className="flex items-center px-4 py-2 bg-white border border-gray-200 text-slate-700 rounded-lg hover:bg-gray-50">
          <Download className="w-4 h-4 mr-2" />
          Download Statement
        </button>
      </div>

      {/* Payment Banner */}
      <div className="bg-slate-900 rounded-xl p-8 text-white relative overflow-hidden shadow-lg">
        <div className="relative z-10">
           <h2 className="text-3xl font-bold mb-2">$500.00</h2>
           <p className="text-slate-400 mb-6">Total Outstanding Amount</p>
           <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors flex items-center">
             <CreditCard className="w-5 h-5 mr-2" />
             Pay Now via Stripe
           </button>
        </div>
        <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none">
           <DollarSignIcon size={300} />
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
          <h3 className="font-semibold text-slate-800">Transaction History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-gray-50 text-xs uppercase font-medium text-slate-500">
              <tr>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Description</th>
                <th className="px-6 py-3">Transaction ID</th>
                <th className="px-6 py-3">Amount</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {MOCK_TRANSACTIONS.map((tx) => (
                <tr key={tx.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">{tx.date}</td>
                  <td className="px-6 py-4 font-medium text-slate-800">{tx.description}</td>
                  <td className="px-6 py-4 font-mono text-xs">{tx.id}</td>
                  <td className="px-6 py-4">${tx.amount.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      tx.status === 'PAID' ? 'bg-green-100 text-green-800' :
                      tx.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {tx.status === 'PAID' ? <CheckCircle className="w-3 h-3 mr-1"/> : <AlertCircle className="w-3 h-3 mr-1"/>}
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-blue-600 hover:text-blue-800 font-medium text-xs">Receipt</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const DollarSignIcon = ({ size = 24 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="12" y1="1" x2="12" y2="23"></line>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
  </svg>
);