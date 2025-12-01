import React, { useEffect, useState } from 'react';
import { passportInfoApi } from '../api';
import { pilgrimApi } from '../api/pilgrims';
import { Button } from '../components/Button';

const initialForm = { numero_passeport: '', date_delivrance: '', date_expiration: '', pilgrim_id: '' };

export default function PassportPage() {
  const [passports, setPassports] = useState<any[]>([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [pilgrims, setPilgrims] = useState<any[]>([]);
  const [pilgrimsLoading, setPilgrimsLoading] = useState(false);

  const loadPassports = async () => {
    setLoading(true);
    try {
      const res = await passportInfoApi.list();
      setPassports(res.data || []);
    } finally {
      setLoading(false);
    }
  };

  const loadPilgrims = async () => {
    setPilgrimsLoading(true);
    try {
      const res = await pilgrimApi.list(1, '', '');
      setPilgrims(res.data || []);
    } finally {
      setPilgrimsLoading(false);
    }
  };

  useEffect(() => {
    loadPassports();
    loadPilgrims();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.numero_passeport || !form.pilgrim_id) return;
    const payload = {
      ...form,
      pilgrim_id: Number(form.pilgrim_id),
    };
    if (editingId) {
      await passportInfoApi.update(editingId, payload);
    } else {
      await passportInfoApi.create(payload);
    }
    setForm(initialForm);
    setEditingId(null);
    loadPassports();
  };

  const handleEdit = (passport: any) => {
    setEditingId(passport.id);
    setForm({
      numero_passeport: passport.numero_passeport,
      date_delivrance: passport.date_delivrance || '',
      date_expiration: passport.date_expiration || '',
      pilgrim_id: passport.pilgrim_id,
    });
  };

  const handleDelete = async (id: number) => {
    await passportInfoApi.delete(id);
    loadPassports();
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Passport Management</h1>
      <form onSubmit={handleSubmit} className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-2 items-end">
        <input name="numero_passeport" value={form.numero_passeport} onChange={handleChange} placeholder="Num Passeport" className="p-2 border rounded" />
        <input name="date_delivrance" type="date" value={form.date_delivrance} onChange={handleChange} className="p-2 border rounded" />
        <input name="date_expiration" type="date" value={form.date_expiration} onChange={handleChange} className="p-2 border rounded" />
        <select name="pilgrim_id" value={form.pilgrim_id} onChange={handleChange} className="p-2 border rounded" required>
          <option value="">Select Pilgrim</option>
          {pilgrimsLoading ? <option>Loading...</option> :
            pilgrims.map((pilgrim: any) => (
              <option key={pilgrim.id} value={pilgrim.id}>
                {pilgrim.full_name || pilgrim.nom_francais + ' ' + pilgrim.prenom_francais}
              </option>
            ))}
        </select>
        <Button type="submit">{editingId ? 'Update' : 'Add'}</Button>
        {editingId && <Button type="button" variant="secondary" onClick={() => { setEditingId(null); setForm(initialForm); }}>Cancel</Button>}
      </form>
      <div className="bg-white rounded shadow p-4">
        {loading ? <div>Loading...</div> : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="py-2">Num</th>
                <th>Date Livraison</th>
                <th>Date Expiration</th>
                <th>Pilgrim</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {passports.map((p) => {
                const pilgrim = pilgrims.find((pl) => pl.id === p.pilgrim_id);
                return (
                  <tr key={p.id} className="border-b">
                    <td>{p.numero_passeport}</td>
                    <td>{p.date_delivrance}</td>
                    <td>{p.date_expiration}</td>
                    <td>{pilgrim ? (pilgrim.full_name || pilgrim.nom_francais + ' ' + pilgrim.prenom_francais) : p.pilgrim_id}</td>
                    <td>
                      <Button type="button" variant="secondary" onClick={() => handleEdit(p)}>Edit</Button>
                      <Button type="button" variant="danger" onClick={() => handleDelete(p.id)}>Delete</Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
