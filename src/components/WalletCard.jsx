import React from 'react';
import { Copy, RefreshCw, Layers } from 'lucide-react';
import { formatStellarAddress } from '../utils/stellar';

export default function WalletCard({ walletAddress, balance, onRefresh, triggerToast }) {
  
  const handleCopy = () => {
    if (!walletAddress) return;
    // Issue #7: Add copy-to-clipboard functionality
    navigator.clipboard.writeText(walletAddress);
    triggerToast("Address copied to clipboard!", "success");
  };

  return (
    <div className="glass-card wallet-glow-card fade-in">
      <div className="wallet-header">
        <div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Active Account
          </span>
          <h2 style={{ marginTop: '0.25rem', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
            Stellar Testnet
          </h2>
        </div>
        
        {walletAddress && (
          <div className="wallet-address">
            <span>{formatStellarAddress(walletAddress)}</span>
            <button 
              onClick={handleCopy} 
              style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
              title="Copy Address"
            >
              <Copy size={14} />
            </button>
          </div>
        )}
      </div>

      <div className="wallet-balance">
        {balance} <span>XLM</span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>TRUSTLINES</div>
            <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--accent-secondary)' }}>2 Active</div>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>NETWORK FEE</div>
            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>100 Stroops</div>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {/* Issue #13: Open Trustline modal */}
          <button className="btn btn-secondary" style={{ padding: '0.5rem' }} title="Manage Trustlines">
            <Layers size={16} />
          </button>
          
          <button className="btn btn-secondary" style={{ padding: '0.5rem' }} onClick={onRefresh} title="Refresh Balance">
            <RefreshCw size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
