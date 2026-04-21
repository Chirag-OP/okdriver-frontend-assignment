export default function ProgressBar(props) {
  const total = 3;
  const progress = ((props.step - 1) / (total - 1)) * 100;

  return (
    <div className="w-[316px] px-8 py-6 ">
      <div className="relative w-full h-2 bg-gray-200 rounded-full">
        <div
          className="absolute top-0 left-0 h-2 bg-gray-600 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        ></div>
        <div className="absolute top-1/2 left-0 w-full flex justify-between -translate-y-1/2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={`w-6 h-6 flex items-center justify-center rounded-full border-2 transition-all duration-300
                ${
                  i < props.step ? "bg-black border-black text-white" : i === props.step
                    ? "bg-white border-black": "bg-white border-gray-300"
                }`}>
              {i < props.step ? "✓" : ""}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}