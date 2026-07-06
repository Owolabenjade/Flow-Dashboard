import React from 'react';
import { Activity, Wallet, Moon, Sun } from 'lucide-react';

export default function Header({ walletAddress, onConnect, isDarkMode, toggleDarkMode }) {
  return (
    <header className="header-wrapper fade-in">
      <div className="logo">
        <Activity size={28} className="text-cyan-500" stroke="#06b6d4" />
        <span>Stellar Flow</span>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {/* Issue #9: Implement Dark/Light Mode toggle */}
        <button 
          className="btn btn-secondary" 
          style={{ padding: '0.5rem', borderRadius: 'var(--radius-sm)' }}
          title="Toggle Light/Dark Theme"
          onClick={toggleDarkMode}
        >
          {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {walletAddress ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="badge badge-success">Connected</span>
          </div>
        ) : (
          <button className="btn btn-primary" onClick={onConnect}>
            <Wallet size={16} />
            Connect Wallet
          </button>
        )}
      </div>
    </header>
  );
}
