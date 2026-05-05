import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useApp } from '@/contexts/AppContext';
import { Trash2, Edit2, Plus } from 'lucide-react';
import { Series, ALL_SERIES } from '@/data/seriesData';

interface AdminDashboardProps {
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onClose }) => {
  const { language } = useApp();
  const [series, setSeries] = useState<Series[]>(ALL_SERIES);
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">
            {language === 'kyar' ? 'အက်မင်ကွန်ဆုံး' : 'Admin Dashboard'}
          </h1>
          <Button onClick={onClose} variant="outline">
            {language === 'kyar' ? 'ပိတ်ပါ' : 'Close'}
          </Button>
        </div>

        {/* Add New Series Button */}
        <Button className="mb-6 bg-gradient-to-r from-purple-600 to-pink-600">
          <Plus className="w-4 h-4 mr-2" />
          {language === 'kyar' ? 'နစ်းရီးထည့်သွင်းပါ' : 'Add New Series'}
        </Button>

        {/* Series Table */}
        <div className="bg-slate-800 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-900 border-b border-slate-700">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">
                  {language === 'kyar' ? 'အမည်' : 'Name'}
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">
                  {language === 'kyar' ? 'အမျိုးအစား' : 'Type'}
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">
                  {language === 'kyar' ? 'အရေအတွက်' : 'Seasons'}
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">
                  {language === 'kyar' ? 'ရွေးချယ်ချက်များ' : 'Actions'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {series.map((s) => (
                <tr key={s.id} className="hover:bg-slate-700/50 transition">
                  <td className="px-6 py-4 text-white">{s.name}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded text-xs font-semibold ${
                        s.type === 'free'
                          ? 'bg-green-900 text-green-200'
                          : s.type === 'paid'
                            ? 'bg-purple-900 text-purple-200'
                            : 'bg-yellow-900 text-yellow-200'
                      }`}
                    >
                      {s.type.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-300">{s.seasons || '-'}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-blue-400 hover:text-blue-300"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-8">
          <div className="bg-slate-800 rounded-lg p-6">
            <p className="text-gray-400 text-sm mb-2">
              {language === 'kyar' ? 'စုစုပေါင်းကာတွန်း' : 'Total Series'}
            </p>
            <p className="text-3xl font-bold text-white">{series.length}</p>
          </div>
          <div className="bg-slate-800 rounded-lg p-6">
            <p className="text-gray-400 text-sm mb-2">
              {language === 'kyar' ? 'အခမဲ့' : 'Free'}
            </p>
            <p className="text-3xl font-bold text-green-400">
              {series.filter((s) => s.type === 'free').length}
            </p>
          </div>
          <div className="bg-slate-800 rounded-lg p-6">
            <p className="text-gray-400 text-sm mb-2">
              {language === 'kyar' ? 'အခကျသည့်' : 'Paid'}
            </p>
            <p className="text-3xl font-bold text-purple-400">
              {series.filter((s) => s.type === 'paid' || s.type === 'bonus').length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
