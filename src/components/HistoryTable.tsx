import React, { useState } from 'react';
import { EarningEntry } from '../utils/calculations';

interface HistoryTableProps {
  earnings: EarningEntry[];
  currency: string;
  onDelete: (id: string) => void;
  onEdit: (id: string, amount: number, notes: string) => void;
}

export default function HistoryTable({ earnings, currency, onDelete, onEdit }: HistoryTableProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editAmount, setEditAmount] = useState('');
  const [editNotes, setEditNotes] = useState('');

  const startEdit = (entry: EarningEntry) => {
    setEditingId(entry.id);
    setEditAmount(entry.amount.toString());
    setEditNotes(entry.notes || '');
  };

  const saveEdit = (id: string) => {
    onEdit(id, Number(editAmount), editNotes);
    setEditingId(null);
  };

  const sortedEarnings = [...earnings].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (earnings.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-8 text-center">
        <p className="text-gray-500">No earnings logged yet. Click the + button to add your first entry!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-xl font-bold text-gray-900">Earnings History</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Notes</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {sortedEarnings.map((entry) => (
              <tr key={entry.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">
                  {new Date(entry.date).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-sm">
                  {editingId === entry.id ? (
                    <input
                      type="number"
                      value={editAmount}
                      onChange={(e) => setEditAmount(e.target.value)}
                      className="w-32 px-2 py-1 border rounded"
                    />
                  ) : (
                    <span className="font-semibold text-green-600">
                      {entry.amount.toLocaleString()} {currency}
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {editingId === entry.id ? (
                    <input
                      type="text"
                      value={editNotes}
                      onChange={(e) => setEditNotes(e.target.value)}
                      className="w-full px-2 py-1 border rounded"
                    />
                  ) : (
                    entry.notes || '-'
                  )}
                </td>
                <td className="px-6 py-4 text-right text-sm">
                  {editingId === entry.id ? (
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => saveEdit(entry.id)}
                        className="text-green-600 hover:text-green-800"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="text-gray-600 hover:text-gray-800"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => startEdit(entry)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          if (confirm('Delete this entry?')) onDelete(entry.id);
                        }}
                        className="text-red-600 hover:text-red-800"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
