import { ThemedText } from '@/components/themed-text';
import { ThemedTextInput } from '@/components/themed-text-input';
import { ThemedView } from '@/components/themed-view';
import { useTransactions } from '@/context/TransactionContext';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet } from 'react-native';

export default function AddTransactionScreen() {
  const router = useRouter();
  const { addTransaction } = useTransactions();
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('income');

  const handleSave = () => {
    if (!amount || !description.trim()) {
      alert('Please fill in all fields');
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    addTransaction({
      amount: numAmount,
      description: description.trim(),
      type,
    });

    // Reset form
    setAmount('');
    setDescription('');
    setType('income');

    // Navigate back
    router.back();
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <ThemedView style={styles.header}>
          <ThemedText type="title">Add Transaction</ThemedText>
        </ThemedView>

        <ThemedView style={styles.form}>
          <ThemedView style={styles.field}>
            <ThemedText type="subtitle" style={styles.label}>
              Amount
            </ThemedText>
            <ThemedTextInput
              placeholder="Enter amount"
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
            />
          </ThemedView>

          <ThemedView style={styles.field}>
            <ThemedText type="subtitle" style={styles.label}>
              Description
            </ThemedText>
            <ThemedTextInput
              placeholder="Enter description"
              value={description}
              onChangeText={setDescription}
              multiline
            />
          </ThemedView>

          <ThemedView style={styles.field}>
            <ThemedText type="subtitle" style={styles.label}>
              Type
            </ThemedText>
            <ThemedView style={styles.typeContainer}>
              <Pressable
                style={[
                  styles.typeButton,
                  type === 'income' && styles.typeButtonActive,
                  type === 'income' && styles.typeButtonIncome,
                ]}
                onPress={() => setType('income')}>
                <ThemedText
                  style={[
                    styles.typeButtonText,
                    type === 'income' && styles.typeButtonTextActive,
                  ]}>
                  Income
                </ThemedText>
              </Pressable>
              <Pressable
                style={[
                  styles.typeButton,
                  type === 'expense' && styles.typeButtonActive,
                  type === 'expense' && styles.typeButtonExpense,
                ]}
                onPress={() => setType('expense')}>
                <ThemedText
                  style={[
                    styles.typeButtonText,
                    type === 'expense' && styles.typeButtonTextActive,
                  ]}>
                  Expense
                </ThemedText>
              </Pressable>
            </ThemedView>
          </ThemedView>
        </ThemedView>
      </ScrollView>

      <ThemedView style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            styles.saveButton,
            pressed && styles.saveButtonPressed,
          ]}
          onPress={handleSave}>
          <ThemedText style={styles.saveButtonText}>Save Transaction</ThemedText>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.cancelButton,
            pressed && styles.cancelButtonPressed,
          ]}
          onPress={() => router.back()}>
          <ThemedText style={styles.cancelButtonText}>Cancel</ThemedText>
        </Pressable>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    marginBottom: 30,
  },
  form: {
    gap: 24,
  },
  field: {
    gap: 8,
  },
  label: {
    marginBottom: 8,
  },
  typeContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  typeButton: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#ddd',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  typeButtonActive: {
    borderWidth: 2,
  },
  typeButtonIncome: {
    borderColor: '#4CAF50',
    backgroundColor: '#E8F5E9',
  },
  typeButtonExpense: {
    borderColor: '#F44336',
    backgroundColor: '#FFEBEE',
  },
  typeButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  typeButtonTextActive: {
    color: '#0a7ea4',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
    gap: 12,
  },
  saveButton: {
    backgroundColor: '#0a7ea4',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveButtonPressed: {
    opacity: 0.8,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  cancelButtonPressed: {
    opacity: 0.8,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

