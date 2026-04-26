export function Results({ onClick, score }) {
  return (
    <div className="h-screen flex flex-col items-center justify-center gap-2.5">
      <h1 className="text-5xl text-white">you have finished the quiz</h1>
      <p className="text-3xl pb-10 text-slate-400">Your score is {score}</p>
      <button
        onClick={onClick}
        className="text-2xl text-slate-50 hover:text-blue-500 border border-slate-100 bg-blue-500 hover:bg-slate-200 transition rounded-2xl shadow-sm p-6"
      >
        Main menu
      </button>
    </div>
  );
}
