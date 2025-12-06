import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiGet, apiPut } from '../../api';

function DepositoTypeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [yearlyReturn, setYearlyReturn] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError('');
        const res = await apiGet(`/deposito-types/${id}`);
        setName(res.data?.name || '');
        setYearlyReturn(res.data?.yearly_return || '');
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError('');
      await apiPut(`/deposito-types/${id}`, { name, yearly_return: Number(yearlyReturn) });
      navigate('/deposito-types');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1>Edit Deposito Type</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="error">Error: {error}</p>}
      {!loading && (
        <form onSubmit={handleSubmit}>
          <label>
            <strong>Name: </strong>
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <label>
            <strong>Yearly Return (%): </strong>
            <input
              type="number"
              value={yearlyReturn}
              onChange={(e) => setYearlyReturn(e.target.value)}
              required
            />
          </label>
          <div className="actions">
            <button className="button-link" type="submit" disabled={saving}>
              {saving ? 'Saving...' : 'Save'}
            </button>
            <button className="button-link" type="button" onClick={() => navigate('/deposito-types')}>
              Back
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default DepositoTypeDetailPage;
