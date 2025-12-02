import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { pilgrimApi } from '../api/pilgrims';
import type { Pilgrim } from '../types';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { ArrowLeft } from 'lucide-react';

export const PilgrimFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Pilgrim>>({
    type_pilgrim: 'Nouveau',
    sexe: 'Homme',
    nom_francais: '',
    prenom_francais: '',
    nom_arabe: '',
    prenom_arabe: '',
    date_naissance: '',
    ville: '',
    tel_1: '',
    tel_2: '',
    type_diabete: '',
    commentaire: '',
  });
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isEdit) {
      loadPilgrim();
    }
  }, [id]);

  const loadPilgrim = async () => {
    setIsLoading(true);
    try {
      const response = await pilgrimApi.get(Number(id));
      if (!response) {
        setError('Pilgrim not found');
        return;
      }
      setFormData(prev => ({ ...prev, ...response }));
    } catch (error: any) {
      const errorMsg = error?.response?.status === 404 
        ? 'Pilgrim not found' 
        : 'Failed to load pilgrim';
      setError(errorMsg);
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationErrors[name]) {
      setValidationErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.nom_francais) errors.nom_francais = 'Last name is required';
    if (!formData.prenom_francais) errors.prenom_francais = 'First name is required';
    if (!formData.date_naissance) errors.date_naissance = 'Date of birth is required';
    if (!formData.ville) errors.ville = 'City is required';
    if (!formData.tel_1) errors.tel_1 = 'Primary phone is required';
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const errors = validateForm();

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    setIsSaving(true);
    try {
      if (isEdit) {
        await pilgrimApi.update(Number(id), formData);
      } else {
        await pilgrimApi.create(formData);
      }
      navigate('/admin/pilgrims');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save pilgrim');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex items-center space-x-4">
        <button
          onClick={() => navigate('/admin/pilgrims')}
          className="p-2 hover:bg-gray-100 rounded transition"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-3xl font-bold text-gray-900">{isEdit ? 'Edit Pilgrim' : 'Add New Pilgrim'}</h1>
      </div>

      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">{error}</div>}

      {/* Form */}
      <div className="bg-white rounded-lg shadow p-8 max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information Section */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Pilgrim Type</label>
                <select
                  name="type_pilgrim"
                  value={formData.type_pilgrim ?? 'Nouveau'}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Nouveau">Nouveau</option>
                  <option value="Expérimenté">Expérimenté</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                <select
                  name="sexe"
                  value={formData.sexe ?? 'Homme'}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Homme">Homme</option>
                  <option value="Femme">Femme</option>
                </select>
              </div>

              <Input
                label="Last Name (French)"
                name="nom_francais"
                value={formData.nom_francais}
                onChange={handleChange}
                error={validationErrors.nom_francais}
              />

              <Input
                label="First Name (French)"
                name="prenom_francais"
                value={formData.prenom_francais}
                onChange={handleChange}
                error={validationErrors.prenom_francais}
              />

              <Input
                label="Last Name (Arabic)"
                name="nom_arabe"
                value={formData.nom_arabe}
                onChange={handleChange}
              />

              <Input
                label="First Name (Arabic)"
                name="prenom_arabe"
                value={formData.prenom_arabe}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Contact Information Section */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Contact Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Date of Birth"
                type="date"
                name="date_naissance"
                value={formData.date_naissance}
                onChange={handleChange}
                error={validationErrors.date_naissance}
              />

              <Input
                label="City"
                name="ville"
                value={formData.ville}
                onChange={handleChange}
                error={validationErrors.ville}
              />

              <Input
                label="Primary Phone"
                type="tel"
                name="tel_1"
                value={formData.tel_1}
                onChange={handleChange}
                error={validationErrors.tel_1}
              />

              <Input
                label="Secondary Phone"
                type="tel"
                name="tel_2"
                value={formData.tel_2}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Health Information Section */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Health Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Diabetes Type"
                name="type_diabete"
                value={formData.type_diabete}
                onChange={handleChange}
              />
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Comments</label>
              <textarea
                name="commentaire"
                value={formData.commentaire}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Add any additional comments..."
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-4">
            <Button type="button" variant="secondary" onClick={() => navigate('/admin/pilgrims')}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isSaving}>
              {isEdit ? 'Update Pilgrim' : 'Create Pilgrim'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
