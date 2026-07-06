import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import WalletCard from './components/WalletCard';
import TransactionTable from './components/TransactionTable';
import SendPaymentForm from './components/SendPaymentForm';
import DripsStreamer from './components/DripsStreamer';
import { formatStellarAddress } from './utils/stellar';

export default function App() {
  const [walletAddress, setWalletAddress] = useState(null);
  const [balance, setBalance] = useState('0.00');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [toasts, setToasts] = useState([]);
  
  const [transactions, setTransactions] = useState([
    { id: 'tx_1234567890abcdef', type: 'Payment Sent', address: 'GBZ3K5L4J6P3X2W4F8G9H0J1K2L3M4N5O6P7Q8R9S0T1U2V3W4X5Y6Z7', amount: '45.00', time: '10 minutes ago' },
    { id: 'tx_9876543210fedcba', type: 'Payment Received', address: 'GAT6A7B8C9D0E1F2G3H4I5J6K7L8M9N0O1P2Q3R4S5T6U7V8W9X0Y1Z2', amount: '120.00', time: '1 hour ago' },
    { id: 'tx_abcdef1234567890', type: 'Payment Sent', address: 'GD7H8I9J0K1L2M3N4O5P6Q7R8S9T0U1V2W3X4Y5Z6A7B8C9D0E1F2G3', amount: '12.50', time: 'Yesterday' },
  ]);

  const triggerToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    
    // Automatically dismiss toast after 3 seconds
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id));
    }, 3000);
  };

  const handleConnectWallet = () => {
    // Mock wallet connection.
    // In actual implementation (Freighter/Albedo):
    // const address = await getFreighterAddress();
    // if (address) setWalletAddress(address);
    const mockAddress = 'GDW3H74JAL28DJWLSNX83JSKWLAU384JDKALSK2847AKSLSJD83JD827';
    setWalletAddress(mockAddress);
    setBalance('1452.84');
    triggerToast("Wallet connected successfully!", "success");
  };

  const handleRefreshBalance = () => {
    if (!walletAddress) {
      triggerToast("Please connect your wallet first", "error");
      return;
    }
    // Simulate updating balance
    const randomIncrease = (Math.random() * 5).toFixed(2);
    setBalance(prev => (parseFloat(prev) + parseFloat(randomIncrease)).toFixed(2));
    triggerToast("Balance refreshed from testnet Horizon", "success");
  };

  const handleSendPayment = ({ recipient, amount, asset, memo, memoType }) => {
    // Generate mock transaction
    const newTxId = 'tx_' + Math.random().toString(16).substring(2, 18);
    const newTx = {
      id: newTxId,
      type: 'Payment Sent',
      address: recipient,
      amount: amount.toFixed(2),
      time: 'Just now'
    };

    setTransactions(prev => [newTx, ...prev]);
    setBalance(prev => (parseFloat(prev) - amount).toFixed(2));
    triggerToast(`Sent ${amount} ${asset} to ${formatStellarAddress(recipient)}!`, "success");
  };

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
    // Switch styling dynamically
    document.body.classList.toggle('light-theme');
  };

  return (
    <div className="app-container">
      <div className="header-section">
        <Header 
          walletAddress={walletAddress} 
          onConnect={handleConnectWallet}
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
        />
      </div>

      <div className="main-column">
        <WalletCard 
          walletAddress={walletAddress} 
          balance={balance} 
          onRefresh={handleRefreshBalance}
          triggerToast={triggerToast}
        />
        
        <TransactionTable 
          transactions={transactions} 
        />
      </div>

      <div className="side-column">
        <SendPaymentForm 
          onSubmit={handleSendPayment}
          isWalletConnected={!!walletAddress}
        />
        
        <DripsStreamer 
          isWalletConnected={!!walletAddress}
          triggerToast={triggerToast}
        />
      </div>

      {/* Render active toasts */}
      <div className="toast-container">
        {toasts.map(toast => (
          <div key={toast.id} className={`toast toast-${toast.type}`}>
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
