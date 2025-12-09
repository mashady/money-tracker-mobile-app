import React from 'react';
import { StyleSheet } from 'react-native';
import { ThemedView } from './themed-view';
import { ThemedText } from './themed-text';

export default function BalanceCard({ transactions }) {
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);

  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);

  const balance = totalIncome - totalExpenses;

  return (
    <ThemedView style={styles.card}>
      <ThemedView style={styles.balanceContainer}>
        <ThemedText type="subtitle" style={styles.balanceLabel}>
          Balance
        </ThemedText>
        <ThemedText
          type="title"
          style={[styles.balanceAmount, balance >= 0 ? styles.positive : styles.negative]}>
          ${balance.toFixed(2)}
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.summaryContainer}>
        <ThemedView style={styles.summaryItem}>
          <ThemedText style={styles.summaryLabel}>Income</ThemedText>
          <ThemedText style={styles.incomeAmount}>+${totalIncome.toFixed(2)}</ThemedText>
        </ThemedView>
        <ThemedView style={styles.summaryItem}>
          <ThemedText style={styles.summaryLabel}>Expenses</ThemedText>
          <ThemedText style={styles.expenseAmount}>-${totalExpenses.toFixed(2)}</ThemedText>
        </ThemedView>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    margin: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  balanceContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  balanceLabel: {
    marginBottom: 8,
    opacity: 0.7,
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: 'bold',
  },
  positive: {
    color: '#4CAF50',
  },
  negative: {
    color: '#F44336',
  },
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
    paddingTop: 16,
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 4,
  },
  incomeAmount: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4CAF50',
  },
  expenseAmount: {
    fontSize: 18,
    fontWeight: '600',
    color: '#F44336',
  },
});

