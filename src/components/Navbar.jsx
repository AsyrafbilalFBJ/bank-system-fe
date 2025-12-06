import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiAlignJustify, FiX } from "react-icons/fi";

function Navbar() {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen((prev) => !prev);
  const closeMenu = () => setOpen(false);

  return (
    <nav className="navbar">
      <div className="nav-header">
        <h2>Bank Saving System</h2>
        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={toggleMenu}
        >
          {!open && <FiAlignJustify color='white'/>}
          {open && <FiX color='white'/>}
        </button>
      </div>
      <div className={`nav-links ${open ? 'open' : ''}`}>
        <Link to="/customers" onClick={closeMenu}>
          Customers
        </Link>
        <Link to="/accounts" onClick={closeMenu}>
          Accounts
        </Link>
        <Link to="/deposito-types" onClick={closeMenu}>
          Deposito Types
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
