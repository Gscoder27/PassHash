export default function SlideUpPanel({ open, onClose, title, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className="
          relative
          w-full sm:w-[90%] md:w-[70%] lg:w-[60%]
          h-[90%]
          bg-white
          rounded-t-3xl
          shadow-2xl
          animate-slide-up
          overflow-hidden
        "
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="text-xl font-semibold">{title}</h2>

          <button
            onClick={onClose}
            className="
              h-9 w-9
              flex items-center justify-center
              rounded-full
              hover:bg-gray-200
              transition
              group
            "
          >
            <span className="transition-transform duration-300 group-hover:rotate-90">
              ✕
            </span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto h-full">
          {children}
        </div>
      </div>
    </div>
  );
}
