/**
 * Utility helpers for interacting with the Stellar Network.
 * This module outlines the functions required to fetch data from the Horizon API
 * and interact with browser wallets like Freighter.
 */

// Placeholder for Stellar Horizon API server.
// In production, this would be: new StellarSdk.Horizon.Server('https://horizon-testnet.stellar.org')
export const HORIZON_URL = 'https://horizon-testnet.stellar.org';

/**
 * Format a long Stellar address (G...) to a shortened readable version.
 * e.g. GC3X...2W4F
 * @param {string} address - Full Stellar public key address
 * @returns {string} Shortened address
 */
export function formatStellarAddress(address) {
  if (!address || address.length < 12) return address;
  return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
}

/**
 * Checks if the Freighter wallet extension is installed.
 * @returns {boolean} True if Freighter is installed
 */
export function isFreighterInstalled() {
  // TODO: Implement actual Freighter check:
  // return typeof window !== 'undefined' && !!window.stellarPubKey;
  return false;
}

/**
 * Request public key from Freighter wallet.
 * @returns {Promise<string|null>} Public key or null if failed
 */
export async function getFreighterAddress() {
  // TODO: Issue #17: Integrate Freighter Wallet for signing transactions.
  // Example implementation:
  // if (isFreighterInstalled()) {
  //   try {
  //     const { address } = await window.freighterApi.getAddress();
  //     return address;
  //   } catch (e) {
  //     console.error("Freighter retrieval failed", e);
  //   }
  // }
  console.warn("Freighter wallet is not integrated yet.");
  return null;
}

/**
 * Fetch transaction history for a given Stellar account.
 * @param {string} accountId - The Stellar account ID
 * @returns {Promise<Array>} List of transaction objects
 */
export async function fetchTransactionHistory(accountId) {
  // TODO: Issue #18: Implement real-time updates / Horizon fetching.
  // Fetch from HORIZON_URL/accounts/{accountId}/transactions?limit=10&order=desc
  try {
    const response = await fetch(`${HORIZON_URL}/accounts/${accountId}/transactions?limit=10&order=desc`);
    if (!response.ok) throw new Error("Horizon request failed");
    const data = await response.json();
    return data._embedded.records;
  } catch (error) {
    console.error("Failed fetching Horizon transaction history:", error);
    return [];
  }
}

/**
 * Submits a transaction to the Stellar Network.
 * @param {string} transactionXdr - Base64 encoded transaction envelope XDR
 * @returns {Promise<object>} Response transaction result
 */
export async function submitTransaction(transactionXdr) {
  try {
    const formData = new FormData();
    formData.append('tx', transactionXdr);
    
    const response = await fetch(`${HORIZON_URL}/transactions`, {
      method: 'POST',
      body: formData
    });
    
    const result = await response.json();
    if (!response.ok) throw new Error(result.detail || "Transaction submission failed");
    return result;
  } catch (error) {
    console.error("Failed submitting transaction to Horizon:", error);
    throw error;
  }
}
