export function StartScreen({ onClick }) {
  return (
    <div className="flex flex-col items-center justify-center h-screen gap-20 ">
      <h1 className="text-6xl text-white">Welcome to our React quiz</h1>
      <button
        onClick={onClick}
        className=" text-2xl text-slate-50 hover:text-blue-500 border border-slate-100 bg-blue-500 hover:bg-slate-200 transition rounded-2xl shadow-sm p-6"
      >
        Start Quiz!!!
      </button>
    </div>
  );
}
