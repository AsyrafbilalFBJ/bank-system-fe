import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiPost } from '../../api';

function CustomerCreatePage() {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setError('');
      const res = await apiPost('/customers', { name });
      navigate(`/accounts/create/${res.data.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1>Create Customer</h1>
      {error && <p className="error">Error: {error}</p>}
      <form onSubmit={handleSubmit}>
        <label>
          <strong>Name: </strong>
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
        <div className="actions">
          <button className="button-link mb" type="submit" disabled={submitting}>
            {submitting ? 'Saving...' : 'Save'}
          </button>
          <button className="button-link mb" type="button" onClick={() => navigate('/customers')}>
            Back
          </button>
        </div>
      </form>
    </div>
  );
}

export default CustomerCreatePage;
