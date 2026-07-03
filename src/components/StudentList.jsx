import StudentCard from "./StudentCard";

function StudentList({ students, deleteInfo }) {

  return(
    <div>
{students.map((student) => (
  <StudentCard 
  key={student.id}
  student={student}
  OnDel={deleteInfo}
   />
))}
    </div>
  );
}

export default StudentList;