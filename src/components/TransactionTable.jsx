import React, { useState } from 'react';
import { ArrowUpRight, ArrowDownLeft, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatStellarAddress } from '../utils/stellar';

export default function TransactionTable({ transactions }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Issue #11: Filter transactions by search term
  const filteredTx = transactions.filter(tx => {
    const searchLower = searchTerm.toLowerCase();
    return (
      tx.id.toLowerCase().includes(searchLower) ||
      tx.type.toLowerCase().includes(searchLower) ||
      tx.address.toLowerCase().includes(searchLower)
    );
  });

  // Issue #15: Paginated list calculation
  const totalPages = Math.ceil(filteredTx.length / itemsPerPage) || 1;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredTx.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className="glass-card fade-in" style={{ flexGrow: 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1.25rem' }}>Transaction History</h3>
        
        {/* Issue #11: Search Input */}
        <div className="input-container" style={{ width: '260px' }}>
          <Search size={16} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            placeholder="Search hash or address..." 
            className="form-input" 
            style={{ paddingLeft: '2.25rem', height: '36px', fontSize: '0.85rem' }}
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1); // Reset page on search
            }}
          />
        </div>
      </div>

      <div className="table-container">
        {currentItems.length > 0 ? (
          <table className="data-table">
            <thead>
              <tr>
                <th>Hash</th>
                <th>Type</th>
                <th>Party</th>
                <th>Amount</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.map((tx) => (
                <tr key={tx.id}>
                  <td style={{ fontFamily: 'monospace', color: 'var(--text-muted)' }}>
                    {tx.id.substring(0, 8)}...
                  </td>
                  <td>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      {tx.type === 'Payment Received' ? (
                        <ArrowDownLeft size={14} style={{ color: 'var(--color-success)' }} />
                      ) : (
                        <ArrowUpRight size={14} style={{ color: 'var(--accent-secondary)' }} />
                      )}
                      {tx.type}
                    </span>
                  </td>
                  <td style={{ fontFamily: 'monospace' }}>
                    {formatStellarAddress(tx.address)}
                  </td>
                  <td style={{ fontWeight: 600, color: tx.type === 'Payment Received' ? 'var(--color-success)' : 'inherit' }}>
                    {tx.type === 'Payment Received' ? '+' : '-'}{tx.amount} XLM
                  </td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                    {tx.time}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            No transactions found.
          </div>
        )}
      </div>

      {/* Issue #15: Pagination controls */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredTx.length)} of {filteredTx.length}
          </span>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button 
              className="btn btn-secondary" 
              style={{ padding: '0.4rem 0.8rem' }}
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            >
              <ChevronLeft size={16} />
            </button>
            <button 
              className="btn btn-secondary" 
              style={{ padding: '0.4rem 0.8rem' }}
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
