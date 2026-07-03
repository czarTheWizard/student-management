import { useState, useRef } from "react";

function StudentForm({ onAdd }) {
  const [newStudent, setNewStudent] = useState({
    id: "",
    name: "",
    grade: ""
  });

  const InputRef = useRef();
  const InputRefId = useRef();
  const InputRefGRade = useRef();

  const focusInput = () => InputRef.current.focus();
  const focusInputId = () => InputRefId.current.focus();
  const focusInputGrade = () => InputRefGRade.current.focus();

  const addInfo = () => {
   const success = onAdd(newStudent);
    
   if(success){
    setNewStudent({
      id: "",
      name: "",
      grade: ""
    });
  }
};

  return (
    <div>

      <input
      ref={InputRefId}
        placeholder="ID"
        value={newStudent.id}
        onChange={(e) =>
          setNewStudent({ ...newStudent, id: e.target.value })
        }
      />

      <input
      ref={InputRef}
        placeholder="Name"
        value={newStudent.name}
        onChange={(e) =>
          setNewStudent({ ...newStudent, name: e.target.value })
        }
      />

      <input
      ref={InputRefGRade}
        placeholder="Grade"
        value={newStudent.grade}
        onChange={(e) =>
          setNewStudent({ ...newStudent, grade: e.target.value })
        }
      />

      <button onClick={addInfo}>Add Student</button>
    </div>
  );
}

export default StudentForm;