import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiGet, apiPost } from '../../api';
import { formatRupiah } from '../../utils/formatter';

function AccountDepositPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [account, setAccount] = useState(null);
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const fetchAccount = async () => {
      try {
        setLoading(true);
        const res = await apiGet(`/accounts/${id}`);
        setAccount(res.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchAccount();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setError('');
      setSuccessMessage('');
      await apiPost(`/accounts/${id}/deposit`, { amount: Number(amount), date });
      setSuccessMessage('Deposit successful');
      const refreshed = await apiGet(`/accounts/${id}`);
      setAccount(refreshed.data);
      setAmount('');
      setDate('');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1>Deposit</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="error">Error: {error}</p>}
      {successMessage && <p className="success">{successMessage}</p>}
      {!loading && account && (
        <div>
          <p>
            <strong>Account ID:</strong> {account.id}
          </p>
          <p>
            <strong>Customer Name:</strong> {account.customer_name}
          </p>
          <p>
            <strong>Current Balance:</strong> {formatRupiah(account.balance)}
          </p>
          <form onSubmit={handleSubmit}>
            <label>
              <strong>Amount (Rp): </strong>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </label>
            <div className="actions">
              <button className="button-link" type="submit" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Deposit'}
              </button>
              <button className="button-link" type="button" onClick={() => navigate(`/accounts/${id}`)}>
                Back to Account Detail
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default AccountDepositPage;
