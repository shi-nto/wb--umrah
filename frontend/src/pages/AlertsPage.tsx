import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { alertApi } from '../api';
import { pilgrimApi } from '../api/pilgrims';
import type { Alert, Pilgrim } from '../types';
import { Button } from '../components/Button';
import { AlertCircle, Plus, Trash2 } from 'lucide-react';

export const AlertsPage: React.FC = () => {
  const navigate = useNavigate();
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [pilgrims, setPilgrims] = useState<Pilgrim[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Form state
  const [selectedPilgrim, setSelectedPilgrim] = useState<number | ''>('');
  const [alertType, setAlertType] = useState<string>('');
  const [alertMessage, setAlertMessage] = useState<string>('');

  const alertTypes = [
    'Medical',
    'Dietary',
    'Mobility',
    'Allergy',
    'Medication',
    'Other',
  ];

  const loadAlerts = async () => {
    try {
      setIsLoading(true);
      const res = await alertApi.list(1);
      setAlerts((res as any).data || []);
    } catch (err) {
      console.error('Failed to load alerts', err);
      setErrorMessage('Failed to load alerts');
    } finally {
      setIsLoading(false);
    }
  };

  const loadPilgrims = async () => {
    try {
      const res = await pilgrimApi.list(1);
      setPilgrims((res as any).data || []);
    } catch (err) {
      console.error('Failed to load pilgrims', err);
    }
  };

  useEffect(() => {
    loadAlerts();
    loadPilgrims();
  }, []);

  const handleAddAlert = async () => {
    if (!selectedPilgrim || !alertType || !alertMessage.trim()) {
      setErrorMessage('Please fill in all fields');
      return;
    }

    setIsSaving(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const newAlert = await alertApi.create({
        pilgrim_id: Number(selectedPilgrim),
        type: alertType,
        message: alertMessage.trim(),
      });

      setAlerts([...alerts, newAlert]);
      setSelectedPilgrim('');
      setAlertType('');
      setAlertMessage('');
      setSuccessMessage('Alert created successfully');

      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err: any) {
      console.error('Failed to create alert', err);
      setErrorMessage(err?.response?.data?.message || 'Failed to create alert');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteAlert = async (alertId: number) => {
    if (!window.confirm('Are you sure you want to delete this alert?')) {
      return;
    }

    try {
      await alertApi.delete(alertId);
      setAlerts(alerts.filter(a => a.id !== alertId));
      setSuccessMessage('Alert deleted successfully');

      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err: any) {
      console.error('Failed to delete alert', err);
      setErrorMessage(err?.response?.data?.message || 'Failed to delete alert');
    }
  };

  const getPilgrimName = (pilgrimId: number) => {
    const pilgrim = pilgrims.find(p => p.id === pilgrimId);
    return pilgrim ? `${pilgrim.prenom_francais} ${pilgrim.nom_francais}` : `Pilgrim #${pilgrimId}`;
  };

  const getAlertTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      'Medical': 'bg-red-100 text-red-800',
      'Dietary': 'bg-yellow-100 text-yellow-800',
      'Mobility': 'bg-blue-100 text-blue-800',
      'Allergy': 'bg-purple-100 text-purple-800',
      'Medication': 'bg-pink-100 text-pink-800',
      'Other': 'bg-gray-100 text-gray-800',
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Alert Management</h1>
        <Button variant="secondary" onClick={() => navigate('/admin')}>Back to Dashboard</Button>
      </div>

      {errorMessage && (
        <div className="p-4 bg-red-50 border border-red-200 rounded text-red-700 flex items-start gap-2">
          <AlertCircle size={20} className="flex-shrink-0 mt-0.5" />
          <div>{errorMessage}</div>
        </div>
      )}

      {successMessage && (
        <div className="p-4 bg-green-50 border border-green-200 rounded text-green-700">
          {successMessage}
        </div>
      )}

      {/* Add Alert Form */}
      <div className="bg-white rounded-lg p-6 shadow">
        <h2 className="text-lg font-semibold mb-4">Add New Alert</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Pilgrim</label>
            <select
              value={selectedPilgrim}
              onChange={(e) => setSelectedPilgrim(e.target.value ? Number(e.target.value) : '')}
              className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500"
            >
              <option value="">-- Select Pilgrim --</option>
              {pilgrims.map((pilgrim) => (
                <option key={pilgrim.id} value={pilgrim.id}>
                  {pilgrim.prenom_francais} {pilgrim.nom_francais}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Alert Type</label>
            <select
              value={alertType}
              onChange={(e) => setAlertType(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500"
            >
              <option value="">-- Select Type --</option>
              {alertTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
          <textarea
            value={alertMessage}
            onChange={(e) => setAlertMessage(e.target.value)}
            placeholder="Enter alert message..."
            className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500"
            rows={3}
          />
        </div>

        <Button onClick={handleAddAlert} disabled={isSaving} className="flex items-center gap-2">
          <Plus size={16} />
          {isSaving ? 'Creating...' : 'Create Alert'}
        </Button>
      </div>

      {/* Alerts List */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">All Alerts ({alerts.length})</h2>
        </div>

        {isLoading ? (
          <div className="p-6 text-center text-gray-500">Loading alerts...</div>
        ) : alerts.length === 0 ? (
          <div className="p-6 text-center text-gray-500">No alerts yet. Create one to get started.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Pilgrim</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Type</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Message</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Created</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {alerts.map((alert) => (
                  <tr key={alert.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {getPilgrimName(alert.pilgrim_id)}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getAlertTypeColor(alert.type)}`}>
                        {alert.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
                      {alert.message}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {alert.created_at ? new Date(alert.created_at).toLocaleDateString() : '—'}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleDeleteAlert(alert.id)}
                        className="text-red-600 hover:text-red-800 transition-colors"
                        title="Delete alert"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
