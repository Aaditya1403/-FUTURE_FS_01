import React from 'react';
import { View, Text, Button } from 'react-native';

export default function StudentDashboard({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>Student Dashboard</Text>
      <Button title="Logout" onPress={() => navigation.replace('Login')} />
    </View>
  );
}