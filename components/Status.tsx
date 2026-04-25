import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import React, { useState } from 'react';

type StatusProps = {
  userId: string;
  initialStatus?: boolean;
};

const Status = ({ userId, initialStatus = true }: StatusProps) => {
  const [isOnline, setIsOnline] = useState(initialStatus);
  const [loading, setLoading] = useState(false);

  const toggleAvailability = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `https://svaadya-backend.onrender.com/user/${userId}/availability`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ availability: !isOnline }),
        },
      );

      const result = await response.json();
      if (result.success) {
        setIsOnline(prev => !prev);
      } else {
        Alert.alert('Error', result.message || 'Failed to update status');
      }
    } catch (error) {
      console.error('Toggle Error:', error);
      Alert.alert('Error', 'Server error while updating status');
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.statusContainer,
        { backgroundColor: isOnline ? '#28a745' : '#cccccc' },
      ]}
      onPress={toggleAvailability}
      disabled={loading}
    >
      <Text style={styles.statusText}>
        {isOnline ? 'Online' : 'Offline'}
      </Text>
    </TouchableOpacity>
  );
};

export default Status;

const styles = StyleSheet.create({
  statusContainer: {
    flex: 1,
    padding: 12,
    borderRadius: 6,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
  },
});
