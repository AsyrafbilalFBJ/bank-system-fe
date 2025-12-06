import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiGet, apiDelete } from '../../api';
import { formatRupiah } from '../../utils/formatter';

function AccountListPage() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const loadAccounts = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await apiGet('/accounts');
      setAccounts(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAccounts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this account?')) return;
    try {
      await apiDelete(`/accounts/${id}`);
      await loadAccounts();
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  return (
    <div>
      <h1>Accounts</h1>
      <div className="actions">
        <button className="button-link mb" type="button" onClick={() => navigate('/accounts/create')}>
          Create Account
        </button>
      </div>
      {loading && <p>Loading...</p>}
      {error && <p className="error">Error: {error}</p>}
      {!loading && accounts.length === 0 && <p>No accounts found.</p>}
      {!loading && accounts.length > 0 && (
        <div className="table-wrapper">
          <table className='table'>
            <thead>
              <tr>
                <th>No</th>
                <th>Customer Name</th>
                <th>Deposito Type</th>
                <th>Balance</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {accounts.map((acc, index) => (
                <tr key={acc.id}>
                  <td>{index + 1}</td>
                  <td>{acc.customer_name}</td>
                  <td>{acc.deposito_type_name}</td>
                  <td>{formatRupiah(acc.balance)}</td>
                  <td className="actions">
                    <Link className="button-link" to={`/accounts/${acc.id}`}>
                      View / Edit
                    </Link>
                    <button className="button-link" type="button" onClick={() => handleDelete(acc.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AccountListPage;
