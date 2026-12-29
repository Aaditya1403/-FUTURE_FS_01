import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from 'react-native';
import { AppContext } from '../context/AppContext';

export default function ReportsScreen() {
  const { currentUser, students, updateResult } = useContext(AppContext);
  const isTeacher = currentUser?.role === 'teacher';
  const [marksInput, setMarksInput] = useState({});

  const visibleList = isTeacher
    ? students
    : students.filter(
        (s) => s.email.toLowerCase() === currentUser?.email?.toLowerCase()
      );

  const handleSaveMarks = (id) => {
    const val = marksInput[id];
    if (val === undefined || val === '') {
      Alert.alert('Enter Marks', 'Please enter marks between 0 and 100.');
      return;
    }
    updateResult(id, val);
    Alert.alert('Updated', 'Student result updated!');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        {isTeacher ? 'Student Results Management' : 'My Academic Result'}
      </Text>

      <FlatList
        data={visibleList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>
              {item.name} ({item.rollNo})
            </Text>
            <Text style={styles.result}>
              Marks: {item.marks}/100 | Grade: {item.grade}
            </Text>

            {isTeacher && (
              <View style={styles.editRow}>
                <TextInput
                  style={styles.input}
                  placeholder="New Marks (0-100)"
                  keyboardType="numeric"
                  value={marksInput[item.id] ?? ''}
                  onChangeText={(text) =>
                    setMarksInput((prev) => ({ ...prev, [item.id]: text }))
                  }
                />
                <TouchableOpacity
                  style={styles.btn}
                  onPress={() => handleSaveMarks(item.id)}
                >
                  <Text style={styles.btnText}>Save</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F4F6FA' },
  heading: { fontSize: 16, fontWeight: 'bold', marginBottom: 12, color: '#1E293B' },
  card: { backgroundColor: '#FFF', padding: 14, borderRadius: 8, marginBottom: 10 },
  name: { fontWeight: 'bold', fontSize: 15, color: '#0F172A' },
  result: { color: '#2563EB', fontWeight: '600', marginTop: 4 },
  editRow: { flexDirection: 'row', gap: 8, marginTop: 10 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  btn: { backgroundColor: '#16A34A', paddingHorizontal: 16, justifyContent: 'center', borderRadius: 6 },
  btnText: { color: '#FFF', fontWeight: 'bold' },
});
