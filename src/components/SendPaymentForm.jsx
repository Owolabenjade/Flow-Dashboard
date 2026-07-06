import React, { useState } from 'react';
import { Send, AlertCircle } from 'lucide-react';

export default function SendPaymentForm({ onSubmit, isWalletConnected }) {
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [asset, setAsset] = useState('XLM');
  const [memo, setMemo] = useState('');
  const [memoType, setMemoType] = useState('MEMO_TEXT');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Issue #4: Input validation
    if (!recipient.startsWith('G') || recipient.length !== 56) {
      setError('Invalid recipient address. Stellar addresses must be 56 characters and start with G.');
      return;
    }

    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError('Amount must be a positive number.');
      return;
    }

    onSubmit({ recipient, amount: numericAmount, asset, memo, memoType });
    // Reset Form
    setRecipient('');
    setAmount('');
    setMemo('');
  };

  return (
    <div className="glass-card fade-in">
      <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Send Payment</h3>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="recipient">Recipient Stellar Address</label>
          <input 
            type="text" 
            id="recipient" 
            placeholder="e.g. GC3X...2W4F"
            className="form-input"
            disabled={!isWalletConnected}
            value={recipient}
            onChange={(e) => setRecipient(e.target.value.trim())}
            required
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label htmlFor="amount">Amount</label>
            <input 
              type="number" 
              id="amount" 
              step="any"
              placeholder="0.00"
              className="form-input"
              disabled={!isWalletConnected}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="asset">Asset</label>
            <select 
              id="asset" 
              className="form-input" 
              disabled={!isWalletConnected}
              value={asset}
              onChange={(e) => setAsset(e.target.value)}
              style={{ background: 'rgba(0, 0, 0, 0.3)' }}
            >
              <option value="XLM">XLM</option>
              <option value="USDC">USDC (Circle)</option>
              <option value="yXLM">yXLM (Yield)</option>
            </select>
          </div>
        </div>

        {/* Issue #16: Custom Memo Support */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1rem' }}>
          <div className="form-group">
            <label htmlFor="memoType">Memo Type</label>
            <select
              id="memoType"
              className="form-input"
              disabled={!isWalletConnected}
              value={memoType}
              onChange={(e) => setMemoType(e.target.value)}
              style={{ background: 'rgba(0, 0, 0, 0.3)', fontSize: '0.8rem', padding: '0.75rem 0.5rem' }}
            >
              <option value="MEMO_TEXT">Text</option>
              <option value="MEMO_ID">ID (Number)</option>
              <option value="MEMO_HASH">Hash</option>
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="memo">Memo (Optional)</label>
            <input 
              type="text" 
              id="memo" 
              placeholder="Payment description"
              className="form-input"
              disabled={!isWalletConnected}
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
            />
          </div>
        </div>

        {error && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-danger)', fontSize: '0.85rem', marginBottom: '1rem' }}>
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <button 
          type="submit" 
          className="btn btn-accent" 
          style={{ width: '100%', marginTop: '0.5rem' }}
          disabled={!isWalletConnected}
        >
          <Send size={16} />
          Submit Transaction
        </button>
      </form>
    </div>
  );
}
