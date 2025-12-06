import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiGet, apiPost } from '../../api';
import { formatRupiah } from '../../utils/formatter';

function AccountWithdrawPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [account, setAccount] = useState(null);
  const [endingBalanceInfo, setEndingBalanceInfo] = useState(null);
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const loadAccount = async () => {
    try {
      setLoading(true);
      setError('');
      const accRes = await apiGet(`/accounts/${id}`);
      setAccount(accRes.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const calculateEndingBalance = async () => {
    try {
      setLoading(true);
      setError('');
      const endingRes = await apiGet(`/accounts/${id}/calculate-ending-balance`);
      setEndingBalanceInfo(endingRes.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
      loadAccount();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setError('');
      setSuccessMessage('');
      await apiPost(`/accounts/${id}/withdraw`, { amount: Number(amount), date });
      setSuccessMessage('Withdrawal successful');
      calculateEndingBalance();
      setAmount('');
      setDate('');
      await loadAccount();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1>Withdraw</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="error">Error: {error}</p>}
      {successMessage && endingBalanceInfo && (
        <div className='mb'>
          <p className="success">{successMessage}</p>
          <p>
            <strong>Projected Ending Balance (months {endingBalanceInfo.months}):</strong>{' '}
            {formatRupiah(endingBalanceInfo.ending_balance)}
          </p>
        </div>
      )}
      {!loading && account && (
        <div>
          <p>
            <strong>Account ID: </strong> {account.id}
          </p>
          <p>
            <strong>Customer Name:</strong> {account.customer_name}
          </p>
          <p>
            <strong>Current Balance: </strong> {formatRupiah(account.balance)}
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
                {submitting ? 'Submitting...' : 'Submit Withdraw'}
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

export default AccountWithdrawPage;
