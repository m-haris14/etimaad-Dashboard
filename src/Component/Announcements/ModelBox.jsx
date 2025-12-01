const ModelBox = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex justify-center items-center z-50 bg-black/50">
      <div className="bg-stone-50 rounded-lg border border-t-4 border-blue-900 text-black w-[60%] shadow-2xl h-auto max-w-full p-5 relative animate-fadeIn">
        <h2 className="text-lg mb-3 font-semibold text-center">{title}</h2>
        <div className="w-full">{children}</div>
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default ModelBox;
