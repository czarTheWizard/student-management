import { useRef, useMemo, useEffect, useState } from "react";
import useStudent from "./hooks/useStudent";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";

function App() {
  const {
    search,
    setSearch,
    students,
    setStudents,
    originalDATA,
    addInfo,
    deleteInfo,
    UpdateInfo,
    updateStudent,
    setUpdateStudent,
   setNewStudent,
   newStudent
  } = useStudent();



  useEffect(() => {
    console.log(`Total students: ${students.length}`);
  }, [students]);

  const filteredStu = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  const honorNgani = useMemo(() => {
    console.log("Calculating honor students...");
    return students
      .filter((student) => student.grade >= 90)
      .sort((a, b) => b.grade - a.grade);
  }, [students]);

  const avEga = useMemo(() => {
    console.log("Calculating average grade...");
    return students.reduce((sum, student) => sum + student.grade, 0);
  }, [students]);

  const SortByNamesAZ = () => {
    const sortedAZ = [...students].sort((a, b) =>
      b.name.localeCompare(a.name)
    );
    setStudents(sortedAZ);
  };

  const sortByNames = () => {
    const sorted = [...students].sort((a, b) =>
      a.name.localeCompare(b.name)
    );
    setStudents(sorted);
  };

  const ResetSort = () => {
    setStudents([...originalDATA]);
  };



  return (
    <div>
      <h1>Student Management</h1>

      <input
        type="text"
        placeholder="Search Student"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <StudentList
        students={filteredStu}
        deleteInfo={deleteInfo}
      />

      <h2>Honor Students</h2>
      {honorNgani.map((student) => (
        <p key={student.id}>
          {student.name} - {student.grade}
        </p>
      ))}

      <p>
        Average Grade:{" "}
        {students.length > 0
          ? (avEga / students.length).toFixed(2)
          : 0}
      </p>
        <h3>Add Student</h3>
        <StudentForm onAdd={addInfo} />
      <h3>Update Student</h3>

      <input
        placeholder="ID"
        value={updateStudent.id}
        onChange={(e) =>
          setUpdateStudent({
            ...updateStudent,
            id: e.target.value
          })
        }
      />

      <input
        placeholder="Name"
        value={updateStudent.name}
        onChange={(e) =>
          setUpdateStudent({
            ...updateStudent,
            name: e.target.value
          })
        }
      />

      <input
        placeholder="Grade"
        value={updateStudent.grade}
        onChange={(e) =>
          setUpdateStudent({
            ...updateStudent,
            grade: e.target.value
          })
        }
      />

      <button onClick={() => UpdateInfo(updateStudent)}>
        Update Information
      </button>
         <br />
      <button onClick={sortByNames}>Sort A-Z</button>
      <br />
      <button onClick={SortByNamesAZ}>Sort Z-A</button>
      <br />
      <button onClick={ResetSort}>Reset Sort</button>
      
    </div>
  );
}

export default App;