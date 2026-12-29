import React, { createContext, useState } from 'react';

export const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);

  const [users, setUsers] = useState([
    {
      id: 'T1',
      name: 'Prof. Sharma',
      email: 'teacher@college.com',
      password: '123',
      role: 'teacher',
    },
    {
      id: 'S1',
      name: 'Aaditya Sharma',
      email: 'student@college.com',
      password: '123',
      role: 'student',
      rollNo: 'IT-101',
      course: 'B.Tech IT',
    },
  ]);

  const [students, setStudents] = useState([
    {
      id: 'S1',
      rollNo: 'IT-101',
      name: 'Aaditya Sharma',
      email: 'student@college.com',
      course: 'B.Tech IT',
      attendance: 'Present',
      marks: 86,
      grade: 'A',
    },
  ]);

  const calculateGrade = (marks) => {
    const score = Number(marks) || 0;
    if (score >= 90) return 'A+';
    if (score >= 80) return 'A';
    if (score >= 70) return 'B';
    if (score >= 50) return 'C';
    return 'F';
  };

  const loginUser = (email, password, role) => {
    const found = users.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password &&
        u.role === role
    );
    if (found) {
      setCurrentUser(found);
      return { success: true };
    }
    return { success: false, message: 'Invalid email, password, or role.' };
  };

  const registerStudent = ({ name, email, password, rollNo, course }) => {
    const exists = users.some(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (exists) {
      return { success: false, message: 'Email already registered.' };
    }

    const newId = 'S' + Date.now().toString().slice(-4);
    const newUser = {
      id: newId,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role: 'student',
      rollNo: rollNo.trim(),
      course: course.trim() || 'B.Tech IT',
    };

    const newRecord = {
      id: newId,
      rollNo: rollNo.trim(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      course: course.trim() || 'B.Tech IT',
      attendance: 'Present',
      marks: 0,
      grade: 'Pending',
    };

    setUsers((prev) => [...prev, newUser]);
    setStudents((prev) => [...prev, newRecord]);
    setCurrentUser(newUser);
    return { success: true };
  };

  const logoutUser = () => setCurrentUser(null);

  const addStudent = ({ name, rollNo, email, course }) => {
    const newId = 'S' + Date.now().toString().slice(-4);
    const cleanEmail = email.trim().toLowerCase();

    setStudents((prev) => [
      ...prev,
      {
        id: newId,
        rollNo: rollNo.trim(),
        name: name.trim(),
        email: cleanEmail,
        course: course.trim() || 'B.Tech IT',
        attendance: 'Present',
        marks: 0,
        grade: 'Pending',
      },
    ]);

    setUsers((prev) => [
      ...prev,
      {
        id: newId,
        name: name.trim(),
        email: cleanEmail,
        password: '123',
        role: 'student',
        rollNo: rollNo.trim(),
        course: course.trim() || 'B.Tech IT',
      },
    ]);
  };

  const editStudent = (id, updatedData) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updatedData } : s))
    );
  };

  const deleteStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const toggleAttendance = (id) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, attendance: s.attendance === 'Present' ? 'Absent' : 'Present' }
          : s
      )
    );
  };

  const updateResult = (id, marks) => {
    const numericMarks = Math.min(100, Math.max(0, Number(marks) || 0));
    setStudents((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, marks: numericMarks, grade: calculateGrade(numericMarks) }
          : s
      )
    );
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        students,
        loginUser,
        registerStudent,
        logoutUser,
        addStudent,
        editStudent,
        deleteStudent,
        toggleAttendance,
        updateResult,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
