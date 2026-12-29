import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { AppContext } from '../context/AppContext';

export default function DashboardScreen({ navigation }) {
  const { currentUser, students, logoutUser } = useContext(AppContext);

  const isTeacher = currentUser?.role === 'teacher';
  const myRecord = students.find(
    (s) => s.email.toLowerCase() === currentUser?.email?.toLowerCase()
  );

  const presentCount = students.filter((s) => s.attendance === 'Present').length;

  const handleLogout = () => {
    logoutUser();
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerCard}>
        <Text style={styles.welcome}>Welcome, {currentUser?.name}</Text>
        <Text style={styles.badge}>
          Role: {isTeacher ? 'TEACHER (Admin Access)' : `STUDENT (${myRecord?.rollNo || ''})`}
        </Text>
      </View>

      {isTeacher ? (
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{students.length}</Text>
            <Text style={styles.statLabel}>Total Students</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{presentCount}</Text>
            <Text style={styles.statLabel}>Present Today</Text>
          </View>
        </View>
      ) : (
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{myRecord?.attendance || 'N/A'}</Text>
            <Text style={styles.statLabel}>My Attendance</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>
              {myRecord ? `${myRecord.marks}% (${myRecord.grade})` : 'N/A'}
            </Text>
            <Text style={styles.statLabel}>My Result</Text>
          </View>
        </View>
      )}

      <TouchableOpacity
        style={styles.menuBtn}
        onPress={() => navigation.navigate('Students')}
      >
        <Text style={styles.menuText}>
          {isTeacher ? 'Manage Students (Add / Edit / Delete)' : 'View Student Directory'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menuBtn}
        onPress={() => navigation.navigate('Attendance')}
      >
        <Text style={styles.menuText}>
          {isTeacher ? 'Mark Student Attendance' : 'View Attendance Status'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menuBtn}
        onPress={() => navigation.navigate('Reports')}
      >
        <Text style={styles.menuText}>
          {isTeacher ? 'Update & View Results' : 'View My Exam Result'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F4F6FA' },
  headerCard: {
    backgroundColor: '#1E293B',
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
  },
  welcome: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  badge: { color: '#93C5FD', marginTop: 4, fontWeight: '600' },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  statBox: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 2,
  },
  statNumber: { fontSize: 20, fontWeight: 'bold', color: '#2563EB' },
  statLabel: { color: '#64748B', marginTop: 4, fontSize: 13 },
  menuBtn: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2563EB',
  },
  menuText: { fontSize: 15, fontWeight: '600', color: '#1E293B' },
  logoutBtn: {
    backgroundColor: '#DC2626',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 'auto',
  },
  logoutText: { color: '#FFF', fontWeight: 'bold' },
});
