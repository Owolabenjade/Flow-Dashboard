import React, { useState, useEffect } from 'react';
import { Play, Pause, Plus, Trash2 } from 'lucide-react';
import { formatStellarAddress } from '../utils/stellar';

export default function DripsStreamer({ isWalletConnected, triggerToast }) {
  const [streams, setStreams] = useState([
    { id: 1, recipient: 'GBZ3K...6P3X', rate: 0.0005, accumulated: 0.125, active: true, label: 'Core Dev Funding' },
    { id: 2, recipient: 'GAT6A...7W2K', rate: 0.0001, accumulated: 0.043, active: false, label: 'Community Lead Contribution' }
  ]);
  const [newRecipient, setNewRecipient] = useState('');
  const [newRate, setNewRate] = useState('');
  const [newLabel, setNewLabel] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  // Real-time ticking of active streams to show the "drip" effect
  useEffect(() => {
    const timer = setInterval(() => {
      setStreams(prevStreams => 
        prevStreams.map(stream => {
          if (stream.active) {
            return {
              ...stream,
              accumulated: stream.accumulated + stream.rate
            };
          }
          return stream;
        })
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const toggleStream = (id) => {
    setStreams(prev => prev.map(s => s.id === id ? { ...s, active: !s.active } : s));
  };

  const deleteStream = (id) => {
    setStreams(prev => prev.filter(s => s.id !== id));
    triggerToast("Drips stream deleted successfully", "success");
  };

  const handleCreateStream = (e) => {
    e.preventDefault();
    if (!newRecipient || !newRate) return;

    const rateVal = parseFloat(newRate);
    if (isNaN(rateVal) || rateVal <= 0) {
      triggerToast("Rate must be positive", "error");
      return;
    }

    const newStream = {
      id: Date.now(),
      recipient: newRecipient.length > 12 ? `${newRecipient.substring(0, 5)}...${newRecipient.substring(newRecipient.length - 4)}` : newRecipient,
      rate: rateVal,
      accumulated: 0,
      active: true,
      label: newLabel || 'Community Stream'
    };

    setStreams(prev => [...prev, newStream]);
    setNewRecipient('');
    setNewRate('');
    setNewLabel('');
    setShowAddForm(false);
    triggerToast("New Drips stream created", "success");
  };

  return (
    <div className="glass-card fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1.25rem' }}>Active Drips Streams</h3>
        <button 
          className="btn btn-secondary" 
          style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
          disabled={!isWalletConnected}
          onClick={() => setShowAddForm(!showAddForm)}
        >
          <Plus size={14} />
          {showAddForm ? 'Cancel' : 'New Stream'}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleCreateStream} style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem', border: '1px dashed var(--border-color)' }}>
          <div className="form-group">
            <label htmlFor="streamRecipient">Recipient Key</label>
            <input 
              type="text" 
              id="streamRecipient" 
              className="form-input" 
              placeholder="G..." 
              value={newRecipient} 
              onChange={e => setNewRecipient(e.target.value.trim())} 
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="streamRate">Drip Rate (XLM / second)</label>
            <input 
              type="number" 
              step="any" 
              id="streamRate" 
              className="form-input" 
              placeholder="0.0001" 
              value={newRate} 
              onChange={e => setNewRate(e.target.value)} 
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="streamLabel">Label</label>
            <input 
              type="text" 
              id="streamLabel" 
              className="form-input" 
              placeholder="Project Support / Core Developer" 
              value={newLabel} 
              onChange={e => setNewLabel(e.target.value)} 
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.5rem' }}>
            Initialize Stream
          </button>
        </form>
      )}

      <div className="stream-grid">
        {streams.map(stream => (
          <div className="stream-item" key={stream.id}>
            <div className="stream-info">
              <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{stream.label}</span>
              <span className="stream-recipient" style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                To: {stream.recipient}
              </span>
              <span className="stream-rate">
                Rate: {stream.rate} XLM/sec | Accumulated: <strong style={{ color: 'var(--accent-secondary)' }}>{stream.accumulated.toFixed(5)} XLM</strong>
              </span>
            </div>
            
            <div style={{ display: 'flex', gap: '0.5rem', zIndex: 10 }}>
              <button 
                className="btn btn-secondary" 
                style={{ padding: '0.4rem', borderRadius: 'var(--radius-sm)' }}
                onClick={() => toggleStream(stream.id)}
                title={stream.active ? 'Pause Stream' : 'Resume Stream'}
              >
                {stream.active ? <Pause size={14} style={{ color: 'var(--color-warning)' }} /> : <Play size={14} style={{ color: 'var(--color-success)' }} />}
              </button>
              <button 
                className="btn btn-secondary" 
                style={{ padding: '0.4rem', borderRadius: 'var(--radius-sm)' }}
                onClick={() => deleteStream(stream.id)}
                title="Remove Stream"
              >
                <Trash2 size={14} style={{ color: 'var(--color-danger)' }} />
              </button>
            </div>

            {stream.active && (
              <div 
                className="stream-progress-bar" 
                style={{ width: `${(stream.accumulated % 1) * 100}%` }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
