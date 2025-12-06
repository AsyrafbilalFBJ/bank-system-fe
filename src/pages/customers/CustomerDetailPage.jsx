import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiGet, apiPut } from '../../api';

function CustomerDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        setLoading(true);
        const res = await apiGet(`/customers/${id}`);
        setName(res.data?.name || '');
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCustomer();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError('');
      await apiPut(`/customers/${id}`, { name });
      navigate('/customers');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1>Edit Customer</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="error">Error: {error}</p>}
      {!loading && (
        <form onSubmit={handleSubmit}>
          <label>
            <strong>Name: </strong>
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <div className="actions">
            <button className="button-link" type="submit" disabled={saving}>
              {saving ? 'Saving...' : 'Save'}
            </button>
            <button className="button-link" type="button" onClick={() => navigate('/customers')}>
              Back
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default CustomerDetailPage;
