import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import CustomerListPage from './pages/customers/CustomerListPage';
import CustomerCreatePage from './pages/customers/CustomerCreatePage';
import CustomerDetailPage from './pages/customers/CustomerDetailPage';
import AccountListPage from './pages/accounts/AccountListPage';
import AccountCreatePage from './pages/accounts/AccountCreatePage';
import AccountDetailPage from './pages/accounts/AccountDetailPage';
import AccountDepositPage from './pages/accounts/AccountDepositPage';
import AccountWithdrawPage from './pages/accounts/AccountWithdrawPage';
import DepositoTypeListPage from './pages/depositoTypes/DepositoTypeListPage';
import DepositoTypeCreatePage from './pages/depositoTypes/DepositoTypeCreatePage';
import DepositoTypeDetailPage from './pages/depositoTypes/DepositoTypeDetailPage';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/customers" replace />} />

          <Route path="/customers" element={<CustomerListPage />} />
          <Route path="/customers/create" element={<CustomerCreatePage />} />
          <Route path="/customers/:id" element={<CustomerDetailPage />} />

          <Route path="/accounts" element={<AccountListPage />} />
          <Route path="/accounts/create" element={<AccountCreatePage />} />
          <Route path="/accounts/create/:id" element={<AccountCreatePage />} />
          <Route path="/accounts/:id" element={<AccountDetailPage />} />
          <Route path="/accounts/:id/deposit" element={<AccountDepositPage />} />
          <Route path="/accounts/:id/withdraw" element={<AccountWithdrawPage />} />

          <Route path="/deposito-types" element={<DepositoTypeListPage />} />
          <Route path="/deposito-types/create" element={<DepositoTypeCreatePage />} />
          <Route path="/deposito-types/:id" element={<DepositoTypeDetailPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
