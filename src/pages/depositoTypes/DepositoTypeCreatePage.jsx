import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiPost } from '../../api';

function DepositoTypeCreatePage() {
  const [name, setName] = useState('');
  const [yearlyReturn, setYearlyReturn] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setError('');
      await apiPost('/deposito-types', { name, yearly_return: Number(yearlyReturn) });
      navigate('/deposito-types');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1>Create Deposito Type</h1>
      {error && <p className="error">Error: {error}</p>}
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
          <button className="button-link mb" type="submit" disabled={submitting}>
            {submitting ? 'Saving...' : 'Save'}
          </button>
          <button className="button-link mb" type="button" onClick={() => navigate('/deposito-types')}>
            Back
          </button>
        </div>
      </form>
    </div>
  );
}

export default DepositoTypeCreatePage;
