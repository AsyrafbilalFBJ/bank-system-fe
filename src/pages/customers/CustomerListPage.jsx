import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiGet, apiDelete } from '../../api';

function CustomerListPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const loadCustomers = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await apiGet('/customers');
      setCustomers(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this customer?')) return;
    try {
      await apiDelete(`/customers/${id}`);
      await loadCustomers();
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  return (
    <div>
      <h1>Customers</h1>
      <div className="actions">
        <button className="button-link mb" type="button" onClick={() => navigate('/customers/create')}>
          Create Customer
        </button>
      </div>
      {loading && <p>Loading...</p>}
      {error && <p className="error">Error: {error}</p>}
      {!loading && customers.length === 0 && <p>No customers found.</p>}
      {!loading && customers.length > 0 && (
        <div className="table-wrapper">
          <table className='table'>
            <thead>
              <tr>
                <th>No</th>
                <th>Name</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c, index) => (
                <tr key={c.id}>
                  <td>{index + 1}</td>
                  <td>{c.name}</td>
                  <td className="actions">
                    <Link className="button-link" to={`/customers/${c.id}`}>
                      View / Edit
                    </Link>
                    <button className="button-link" type="button" onClick={() => handleDelete(c.id)}>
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

export default CustomerListPage;
