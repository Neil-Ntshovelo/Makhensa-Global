"use client";

import React from "react";
import { Edit2, Trash2, Eye } from "lucide-react";

interface AdminTableProps {
  headers: string[];
  children: React.ReactNode;
}

const AdminTable: React.FC<AdminTableProps> = ({ headers, children }) => {
  return (
    <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              {headers.map((header) => (
                <th key={header} className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {children}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminTable;
