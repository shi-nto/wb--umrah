import React, { useEffect, useState } from 'react';
import { relationshipApi } from '../api';
import { Button } from '../components/Button';

export const RelationshipManagerPage: React.FC = () => {
  const [relationships, setRelationships] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ pilgrim_a_id: '', pilgrim_b_id: '', relation_type: '' });
  const [editingId, setEditingId] = useState<number | null>(null);

  const loadRelationships = async () => {
    setIsLoading(true);
    try {
      const res = await relationshipApi.list(1);
      setRelationships(res.data || []);
    } catch (e) {
      setError('Failed to load relationships');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadRelationships();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        // No update endpoint in API, so delete and re-create
        await relationshipApi.delete(editingId);
      }
      await relationshipApi.create({
        pilgrim_a_id: Number(form.pilgrim_a_id),
        pilgrim_b_id: Number(form.pilgrim_b_id),
        relation_type: form.relation_type,
      });
      setForm({ pilgrim_a_id: '', pilgrim_b_id: '', relation_type: '' });
      setEditingId(null);
      await loadRelationships();
    } catch (e) {
      setError('Failed to save relationship');
    }
  };

  const handleEdit = (rel: any) => {
    setEditingId(rel.id);
    setForm({
      pilgrim_a_id: rel.pilgrim_a_id,
      pilgrim_b_id: rel.pilgrim_b_id,
      relation_type: rel.relation_type,
    });
  };

  const handleDelete = async (id: number) => {
    try {
      await relationshipApi.delete(id);
      await loadRelationships();
    } catch (e) {
      setError('Failed to delete relationship');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Relationship Manager</h1>
      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 mb-4">{error}</div>}
      <form onSubmit={handleSubmit} className="mb-6 space-y-2">
        <input name="pilgrim_a_id" value={form.pilgrim_a_id} onChange={handleChange} placeholder="Pilgrim A ID" className="p-2 border rounded w-full" />
        <input name="pilgrim_b_id" value={form.pilgrim_b_id} onChange={handleChange} placeholder="Pilgrim B ID" className="p-2 border rounded w-full" />
        <select name="relation_type" value={form.relation_type} onChange={handleChange} className="p-2 border rounded w-full">
          <option value="">Select relation type</option>
          <option value="Père">Père</option>
          <option value="Mère">Mère</option>
          <option value="Frère">Frère</option>
          <option value="Sœur">Sœur</option>
          <option value="Époux">Époux</option>
          <option value="Épouse">Épouse</option>
          <option value="Enfant">Enfant</option>
          <option value="Ami">Ami</option>
        </select>
        <Button type="submit">{editingId ? 'Update' : 'Add'} Relationship</Button>
        {editingId && <Button type="button" variant="secondary" onClick={() => { setEditingId(null); setForm({ pilgrim_a_id: '', pilgrim_b_id: '', relation_type: '' }); }}>Cancel</Button>}
      </form>
      <table className="w-full text-left border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2">ID</th>
            <th className="p-2">Pilgrim A</th>
            <th className="p-2">Pilgrim B</th>
            <th className="p-2">Relation</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {relationships.map((rel) => (
            <tr key={rel.id} className="border-t">
              <td className="p-2">{rel.id}</td>
              <td className="p-2">{rel.pilgrim_a_id}</td>
              <td className="p-2">{rel.pilgrim_b_id}</td>
              <td className="p-2">{rel.relation_type}</td>
              <td className="p-2 space-x-2">
                <Button type="button" variant="secondary" onClick={() => handleEdit(rel)}>Edit</Button>
                <Button type="button" variant="danger" onClick={() => handleDelete(rel.id)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
