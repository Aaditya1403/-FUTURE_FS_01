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

export default function StudentsScreen() {
  const { currentUser, students, addStudent, editStudent, deleteStudent } =
    useContext(AppContext);

  const isTeacher = currentUser?.role === 'teacher';
  const [name, setName] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState('B.Tech IT');
  const [editingId, setEditingId] = useState(null);

  const handleSave = () => {
    if (!name || !rollNo || !email) {
      Alert.alert('Error', 'Name, Roll No, and Email are required.');
      return;
    }

    if (editingId) {
      editStudent(editingId, { name, rollNo, email, course });
      setEditingId(null);
    } else {
      addStudent({ name, rollNo, email, course });
    }

    setName('');
    setRollNo('');
    setEmail('');
    setCourse('B.Tech IT');
  };

  const startEdit = (student) => {
    setEditingId(student.id);
    setName(student.name);
    setRollNo(student.rollNo);
    setEmail(student.email);
    setCourse(student.course);
  };

  return (
    <View style={styles.container}>
      {isTeacher && (
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>
            {editingId ? 'Edit Student' : 'Add New Student'}
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Student Name"
            value={name}
            onChangeText={setName}
          />
          <TextInput
            style={styles.input}
            placeholder="Roll No (e.g. IT-103)"
            value={rollNo}
            onChangeText={setRollNo}
          />
          <TextInput
            style={styles.input}
            placeholder="Student Email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />
          <TextInput
            style={styles.input}
            placeholder="Course"
            value={course}
            onChangeText={setCourse}
          />
          <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
            <Text style={styles.saveBtnText}>
              {editingId ? 'Update Student' : 'Add Student'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <FlatList
        data={students}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>
                {item.name} ({item.rollNo})
              </Text>
              <Text style={styles.meta}>
                {item.course} • {item.email}
              </Text>
            </View>

            {isTeacher && (
              <View style={styles.actions}>
                <TouchableOpacity
                  style={styles.editBtn}
                  onPress={() => startEdit(item)}
                >
                  <Text style={styles.actionText}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.delBtn}
                  onPress={() => deleteStudent(item.id)}
                >
                  <Text style={styles.actionText}>Del</Text>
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
  formCard: { backgroundColor: '#FFF', padding: 14, borderRadius: 10, marginBottom: 14 },
  formTitle: { fontWeight: 'bold', fontSize: 16, marginBottom: 10, color: '#1E293B' },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 6,
    padding: 10,
    marginBottom: 8,
  },
  saveBtn: { backgroundColor: '#2563EB', padding: 12, borderRadius: 6, alignItems: 'center' },
  saveBtnText: { color: '#FFF', fontWeight: 'bold' },
  card: {
    backgroundColor: '#FFF',
    padding: 14,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: { fontWeight: 'bold', fontSize: 15, color: '#0F172A' },
  meta: { color: '#64748B', fontSize: 12, marginTop: 2 },
  actions: { flexDirection: 'row', gap: 8 },
  editBtn: { backgroundColor: '#F59E0B', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6 },
  delBtn: { backgroundColor: '#EF4444', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6 },
  actionText: { color: '#FFF', fontWeight: 'bold', fontSize: 12 },
});
