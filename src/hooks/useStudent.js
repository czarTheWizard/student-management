import { useState, useCallback } from "react";

function useStudent() {
  const [originalDATA] = useState([
    { id: 1, name: "Daffy", grade: 87 },
    { id: 2, name: "Ivy", grade: 92 },
    { id: 3, name: "Ely", grade: 95 }
  ]);

  const [students, setStudents] = useState([...originalDATA]);

  const [search, setSearch] = useState("");


  const [updateStudent, setUpdateStudent] = useState({
    id: "",
    name: "",
    grade: ""
  });

const addInfo = (newStudent) => {
  // check empty fields
  if (!newStudent.id || !newStudent.name || !newStudent.grade) {
    alert("All Fields are required to be filled");
    return false;
  }

  // name length check
  if (newStudent.name.length < 3) {
    alert("Name must be 3 characters");
    return false;
  }

  // number check
  if (isNaN(newStudent.id) || isNaN(newStudent.grade)) {
    alert("ID and Grade must be NUMBERS NGANI");
    return false;
  }

  const id = Number(newStudent.id);
const grade = Number(newStudent.grade);

  // grade range check (FIXED)
  if (grade < 0 || grade > 100) {
    alert("Grade must be 0 - 100");
    return false;
  }

  // duplicate name check
  if (students.some((s) => s.name === newStudent.name)) {
    alert("No Duplicate Names");
    return false;
  }

  // duplicate ID check
  if (students.some((s) => s.id === id)) {
    alert("Student ID already existed");
    return false;
  }

  // SAVE STUDENT
  setStudents([
    ...students,
    {
      id,
      name: newStudent.name,
      grade
    }
  ]);
return true;

  
};
const deleteInfo = useCallback((id) => {
  setStudents((prev) =>
    prev.filter((student) => student.id !== id)
  );
}, []);

const UpdateInfo = (updateStudent) => {
  const updated = students.map((student) =>
    student.id === Number(updateStudent.id)
      ? {
          ...student,
          name: updateStudent.name,
          grade: Number(updateStudent.grade)
        }
      : student
  );

  setStudents(updated);


    setUpdateStudent({
      id: "",
      name: "",
      grade: ""
    });
  };

  return {
    search,
    setSearch,
    students,
    setStudents,
    originalDATA,
    addInfo,
    deleteInfo,
    UpdateInfo,
    updateStudent,
    setUpdateStudent
  };
}

export default useStudent;