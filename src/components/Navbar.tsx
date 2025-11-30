//import { CiSearch } from "react-icons/ci";
interface Props {
    active: "professors" | "courses" | "students";
    setActive: (v: "professors" | "courses" | "students") => void;
    searchTerm: string;
    setSearchTerm: (v: string) => void;
    onSearch: () => void; 
}

const Navbar = ({ active, setActive, searchTerm, setSearchTerm, onSearch }: Props) => {
  const handleKeyDown = (e:React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key ==='Enter') {
      onSearch();
    }
  }
    return (
      <nav className="bg-indigo-600 text-white p-4 flex justify-between items-center text-lg font-semibold">

        <div className="flex gap-6">
            <button
              onClick={() => setActive("professors")}
              className={active === "professors" ? "underline" : ""}
            >
              اساتید
            </button>

            <button
              onClick={() => setActive("courses")}
              className={active === "courses" ? "underline" : ""}
            >
              درس‌ها
            </button>

            <button
              onClick={() => setActive("students")}
              className={active === "students" ? "underline" : ""}
            >
              دانشجوها
            </button>
        </div>

        <div className="flex items-center gap-2">
            <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="جستجوی نام...  "
                className="p-2 pr-4 rounded-lg text-base text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
            />

 <button
                onClick={onSearch}
                className="bg-white text-indigo-600 px-3 py-2 rounded-lg shadow font-semibold hover:bg-indigo-100 transition"
            >
                جست‌وجو 🔍
            </button>
            
        </div>
      </nav>
    );
};

export default Navbar;
