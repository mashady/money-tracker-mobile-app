import React, { createContext, useContext, useState, useEffect } from 'react';
import { saveData, loadData } from '../storage/transactions';

const TransactionContext = createContext();

export const useTransactions = () => {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error('useTransactions must be used within TransactionProvider');
  }
  return context;
};

export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  // Load transactions on app start
  useEffect(() => {
    loadTransactions();
  }, []);

  // Save transactions whenever they change (but not during initial load)
  useEffect(() => {
    if (!isInitialLoad) {
      saveTransactions();
    }
  }, [transactions]);

  const loadTransactions = async () => {
    try {
      const loadedTransactions = await loadData();
      setTransactions(loadedTransactions);
      setIsInitialLoad(false);
    } catch (error) {
      console.error('Error loading transactions:', error);
      setIsInitialLoad(false);
    }
  };

  const saveTransactions = async () => {
    try {
      await saveData(transactions);
    } catch (error) {
      console.error('Error saving transactions:', error);
    }
  };

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Date.now().toString(),
      date: new Date().toISOString(),
    };
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  return (
    <TransactionContext.Provider
      value={{
        transactions,
        addTransaction,
        loadTransactions,
        saveTransactions,
      }}>
      {children}
    </TransactionContext.Provider>
  );
};

