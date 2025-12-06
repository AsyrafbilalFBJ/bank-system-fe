import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiGet, apiPut } from '../../api';
import { formatRupiah } from '../../utils/formatter';

function AccountDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [account, setAccount] = useState(null);
  const [depositoTypes, setDepositoTypes] = useState([]);
  const [depositoTypeId, setDepositoTypeId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError('');
        const [accountRes, depositoTypesRes] = await Promise.all([
          apiGet(`/accounts/${id}`),
          apiGet('/deposito-types'),
        ]);
        setAccount(accountRes.data);
        setDepositoTypes(depositoTypesRes.data || []);
        setDepositoTypeId(accountRes.data?.deposito_type_id || '');
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError('');
      await apiPut(`/accounts/${id}`, { deposito_type_id: Number(depositoTypeId) });
      const updated = await apiGet(`/accounts/${id}`);
      setAccount(updated.data);
      alert('Account updated');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1>Account Detail</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="error">Error: {error}</p>}
      {!loading && account && (
        <div>
          <p>
            <strong>Account ID:</strong> {account.id}
          </p>
          <p>
            <strong>Customer Name:</strong> {account.customer_name}
          </p>
          <p>
            <strong>Balance:</strong> {formatRupiah(account.balance)}
          </p>

          <form onSubmit={handleSave}>
            <label>
              <strong>Deposito Type: </strong>
              <select
                value={depositoTypeId}
                onChange={(e) => setDepositoTypeId(e.target.value)}
                required
              >
                {depositoTypes.map((dt) => (
                  <option key={dt.id} value={dt.id}>
                    {dt.name} (Return: {dt.yearly_return}%)
                  </option>
                ))}
              </select>
            </label>
            <div className="actions">
              <button className="button-link" type="submit" disabled={saving}>
                {saving ? 'Saving...' : 'Save'}
              </button>
              <button className="button-link" type="button" onClick={() => navigate(`/accounts/${id}/deposit`)}>
                Deposit
              </button>
              <button className="button-link" type="button" onClick={() => navigate(`/accounts/${id}/withdraw`)}>
                Withdraw
              </button>
              <button className="button-link" type="button" onClick={() => navigate('/accounts')}>
                Back
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default AccountDetailPage;
