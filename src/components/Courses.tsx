import type{ Course } from "../models/index";

interface Props {
  courses: Course[];
  onSelect: (id: number) => void;
}

const Courses=({ courses, onSelect }: Props)=> {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">لیست درس‌ها</h2>

      <div className="grid grid-cols-2 gap-4">
        {courses.map(c => (
          <button
            key={c.id}
            onClick={() => onSelect(c.id)}
            className="p-4 border rounded bg-gray-50 hover:bg-gray-200"
          >
            <p className="font-semibold">{c.title}</p>
            <p className="text-sm text-gray-600">{c.code}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

export default Courses