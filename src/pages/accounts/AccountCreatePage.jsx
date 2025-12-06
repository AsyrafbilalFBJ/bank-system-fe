import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiGet, apiPost } from '../../api';
import { formatRupiah } from '../../utils/formatter';

function AccountCreatePage() {
  const { id } = useParams();
  const [customerId, setCustomerId] = useState('');
  const [depositoTypeId, setDepositoTypeId] = useState('');
  const [balance, setBalance] = useState(0);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [depositoTypes, setDepositoTypes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        setLoading(true);
        setError('');
        const [customersRes, depositoTypesRes] = await Promise.all([
          apiGet('/customers'),
          apiGet('/deposito-types'),
        ]);
        setCustomers(customersRes.data || []);
        setDepositoTypes(depositoTypesRes.data || []);
        if (id) {
          await apiGet(`/customers/${id}`);
          setCustomerId(id);
          setBalance(0)
        }
      } catch (err) {
        setError(err.message);
        if (id) {
          navigate('/accounts/create');
          setError('');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchOptions();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setError('');
      const res = await apiPost('/accounts', {
        customer_id: Number(customerId),
        deposito_type_id: Number(depositoTypeId),
        balance: Number(balance || 0),
      });
      navigate(`/accounts/${res.data.id}/deposit`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1>Create Account</h1>
      {error && <p className="error">Error: {error}</p>}
      {loading && <p>Loading...</p>}
      {!loading && (
        <form onSubmit={handleSubmit}>
          <label>
            <strong>Customer: </strong>
            <select
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              required
              disabled={id && customerId}
            >
              <option value="">Select customer</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} (ID: {c.id})
                </option>
              ))}
            </select>
          </label>
          <label>
            <strong>Deposito Type: </strong>
            <select
              value={depositoTypeId}
              onChange={(e) => setDepositoTypeId(e.target.value)}
              required
            >
              <option value="">Select deposito type</option>
              {depositoTypes.map((dt) => (
                <option key={dt.id} value={dt.id}>
                  {dt.name} - Return {dt.yearly_return}%
                </option>
              ))}
            </select>
          </label>
          <label>
            <strong>Balance: </strong>
            {formatRupiah(balance)}
          </label>
          <div className="actions">
            <button className="button-link mb" type="submit" disabled={submitting}>
              {submitting ? 'Saving...' : 'Save'}
            </button>
            <button className="button-link mb" type="button" onClick={() => navigate('/accounts')}>
              Back
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default AccountCreatePage;
