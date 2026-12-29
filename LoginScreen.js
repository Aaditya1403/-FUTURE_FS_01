import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { AppContext } from '../context/AppContext';

export default function LoginScreen({ navigation }) {
  const { loginUser } = useContext(AppContext);
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('student@college.com');
  const [password, setPassword] = useState('123');

  const handleRoleSwitch = (selectedRole) => {
    setRole(selectedRole);
    setEmail(
      selectedRole === 'teacher' ? 'teacher@college.com' : 'student@college.com'
    );
    setPassword('123');
  };

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password.');
      return;
    }
    const res = loginUser(email, password, role);
    if (res.success) {
      navigation.replace('Dashboard');
    } else {
      Alert.alert('Login Failed', res.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Management</Text>
      <Text style={styles.subtitle}>Login as Student or Teacher</Text>

      <View style={styles.roleRow}>
        <TouchableOpacity
          style={[styles.roleBtn, role === 'student' && styles.activeRole]}
          onPress={() => handleRoleSwitch('student')}
        >
          <Text
            style={[
              styles.roleText,
              role === 'student' && styles.activeRoleText,
            ]}
          >
            Student
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.roleBtn, role === 'teacher' && styles.activeRole]}
          onPress={() => handleRoleSwitch('teacher')}
        >
          <Text
            style={[
              styles.roleText,
              role === 'teacher' && styles.activeRoleText,
            ]}
          >
            Teacher
          </Text>
        </TouchableOpacity>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.primaryBtn} onPress={handleLogin}>
        <Text style={styles.primaryBtnText}>
          Login as {role === 'teacher' ? 'Teacher' : 'Student'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.linkBtn}
        onPress={() => navigation.navigate('Register')}
      >
        <Text style={styles.linkText}>New Student? Register Here</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#F4F6FA' },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', color: '#1E293B' },
  subtitle: { fontSize: 14, textAlign: 'center', color: '#64748B', marginBottom: 24 },
  roleRow: { flexDirection: 'row', marginBottom: 16, gap: 10 },
  roleBtn: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
  activeRole: { backgroundColor: '#2563EB', borderColor: '#2563EB' },
  roleText: { fontWeight: '600', color: '#334155' },
  activeRoleText: { color: '#FFF' },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  primaryBtn: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 6,
  },
  primaryBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  linkBtn: { marginTop: 18, alignItems: 'center' },
  linkText: { color: '#2563EB', fontWeight: '600' },
});
