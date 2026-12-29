import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { AppContext } from '../context/AppContext';

export default function AttendanceScreen() {
  const { currentUser, students, toggleAttendance } = useContext(AppContext);
  const isTeacher = currentUser?.role === 'teacher';

  const visibleList = isTeacher
    ? students
    : students.filter(
        (s) => s.email.toLowerCase() === currentUser?.email?.toLowerCase()
      );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        {isTeacher ? 'Tap Status to Toggle Attendance' : 'Your Attendance Record'}
      </Text>

      <FlatList
        data={visibleList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const isPresent = item.attendance === 'Present';
          return (
            <View style={styles.row}>
              <View>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.roll}>Roll No: {item.rollNo}</Text>
              </View>

              <TouchableOpacity
                disabled={!isTeacher}
                onPress={() => toggleAttendance(item.id)}
                style={[
                  styles.statusBadge,
                  { backgroundColor: isPresent ? '#16A34A' : '#DC2626' },
                ]}
              >
                <Text style={styles.statusText}>{item.attendance}</Text>
              </TouchableOpacity>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F4F6FA' },
  heading: { fontSize: 16, fontWeight: 'bold', marginBottom: 12, color: '#1E293B' },
  row: {
    backgroundColor: '#FFF',
    padding: 14,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: { fontWeight: 'bold', fontSize: 15 },
  roll: { color: '#64748B', fontSize: 12 },
  statusBadge: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },
  statusText: { color: '#FFF', fontWeight: 'bold' },
});
