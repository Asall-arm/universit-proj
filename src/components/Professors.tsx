import type { Professor } from "../models/index";

interface Props {
  professors: Professor[];
  onSelect: (id: number) => void;
}

const Professors=({ professors, onSelect }: Props)=> {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">لیست اساتید</h2>

      <div className="flex flex-col gap-3">
        {professors.map((p) => (
          <button
            key={p.id}
            onClick={() => onSelect(p.id)}
            className="p-3 bg-gray-100 hover:bg-gray-200 transition rounded text-right"
          >
            <div className="font-semibold">
              {p.firstName} {p.lastName}
            </div>

            <div className="text-sm text-gray-500">
              دپارتمان: {p.department}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default Professors