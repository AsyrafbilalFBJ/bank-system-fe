import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiGet, apiDelete } from '../../api';

function DepositoTypeListPage() {
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const loadTypes = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await apiGet('/deposito-types');
      setTypes(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTypes();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this deposito type?')) return;
    try {
      await apiDelete(`/deposito-types/${id}`);
      await loadTypes();
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  return (
    <div>
      <h1>Deposito Types</h1>
      <div className="actions">
        <button className="button-link mb" type="button" onClick={() => navigate('/deposito-types/create')}>
          Create Deposito Type
        </button>
      </div>
      {loading && <p>Loading...</p>}
      {error && <p className="error">Error: {error}</p>}
      {!loading && types.length === 0 && <p>No deposito types found.</p>}
      {!loading && types.length > 0 && (
        <div className="table-wrapper">
          <table className='table'>
            <thead>
              <tr>
                <th>No</th>
                <th>Name</th>
                <th>Yearly Return</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {types.map((t, index) => (
                <tr key={t.id}>
                  <td>{index + 1}</td>
                  <td>{t.name}</td>
                  <td>{t.yearly_return}%</td>
                  <td className="actions">
                    <Link className="button-link" to={`/deposito-types/${t.id}`}>
                      View / Edit
                    </Link>
                    <button className="button-link" type="button" onClick={() => handleDelete(t.id)}>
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

export default DepositoTypeListPage;
