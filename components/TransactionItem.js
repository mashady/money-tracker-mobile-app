import React from 'react';
import { StyleSheet } from 'react-native';
import { ThemedView } from './themed-view';
import { ThemedText } from './themed-text';

export default function TransactionItem({ transaction }) {
  const isIncome = transaction.type === 'income';
  const amount = parseFloat(transaction.amount || 0);
  const date = new Date(transaction.date);
  const formattedDate = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.content}>
        <ThemedView style={styles.leftSection}>
          <ThemedText type="defaultSemiBold" style={styles.description}>
            {transaction.description || 'No description'}
          </ThemedText>
          <ThemedText style={styles.date}>{formattedDate}</ThemedText>
        </ThemedView>
        <ThemedText
          style={[styles.amount, isIncome ? styles.incomeAmount : styles.expenseAmount]}>
          {isIncome ? '+' : '-'}${amount.toFixed(2)}
        </ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftSection: {
    flex: 1,
    marginRight: 16,
  },
  description: {
    fontSize: 16,
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
    opacity: 0.6,
  },
  amount: {
    fontSize: 18,
    fontWeight: '600',
  },
  incomeAmount: {
    color: '#4CAF50',
  },
  expenseAmount: {
    color: '#F44336',
  },
});

