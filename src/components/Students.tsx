import type { Student } from "../models/index";

interface Props {
  students: Student[];
  onSelect: (id: number) => void;
}

const Students=({ students, onSelect }: Props)=> {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">لیست دانشجوها</h2>

      <div className="flex flex-col gap-3">
        {students.map(s => (
          <button
            key={s.id}
            onClick={() => onSelect(s.id)}
            className="p-3 bg-gray-100 rounded hover:bg-gray-200"
          >
            {s.firstName} {s.lastName}  
            <span className="text-sm text-gray-500"> ({s.studentNumber})</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default Students