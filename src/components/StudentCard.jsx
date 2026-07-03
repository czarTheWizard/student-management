function StudentCard({ student, OnDel }) {
  return (
    <div>
      <p>Id: {student.id}</p>
      <h3>Name: {student.name}</h3>
      <p>Grade: {student.grade}</p>
      <p>
        {student.grade >= 98
          ? "With Highest Honors"
          : student.grade >= 95
          ? "With High Honors"
          : student.grade >= 90
          ? "With Honors"
          : "Passed"}
      </p>
      <p>
        Remark: {student.grade >= 70 ? "Qualified to Graduate" : "Failed"}
      </p>

      <button onClick={() => OnDel(student.id)}>Delete</button>
      <hr />
    </div>
  );
}

export default StudentCard;