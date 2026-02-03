import { useEffect, useState } from "react";

export default function Toast({
    message,
    type = "success", // success | error | info
    duration = 4000,
    onClose,
    details,
    ...props
}) {
    const [visible, setVisible] = useState(true);
    const [expanded, setExpanded] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setVisible(false);
            setTimeout(onClose, 300);
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onClose]);

    if (!visible) return null;

    const colorMap = {
        success: "bg-green-600",
        error: "bg-red-600",
        info: "bg-blue-600",
        warning: "bg-yellow-600",
    };

    return (
        <div
            className={`
        fixed bottom-6 right-6 z-50
        w-[90%] sm:w-96
        text-white rounded-xl shadow-xl
        ${colorMap[type]}
        animate-slide-in
      `}
        >
            {/* Progress bar */}
            <div
                className="h-1 bg-white/40"
                style={{ animation: `toast-progress ${duration}ms linear` }}
            />

            <div className="p-4 flex gap-3">
                <div className="flex-1">
                    <p className="font-semibold">{message}</p>

                    {details && (
                        <button
                            onClick={() => setExpanded(!expanded)}
                            className="text-sm underline mt-1"
                        >
                            {expanded ? "Hide details" : "View details"}
                        </button>
                    )}

                    {props.action && (
                        <button
                            onClick={props.action.onClick}
                            className="ml-2 bg-white text-black px-2 py-1 rounded text-sm font-bold hover:bg-gray-200 transition"
                        >
                            {props.action.label}
                        </button>
                    )}

                    {expanded && (
                        <p className="mt-2 text-sm opacity-90">{details}</p>
                    )}
                </div>

                {/* Close button */}
                <button
                    onClick={() => {
                        setVisible(false);
                        setTimeout(onClose, 300);
                    }}
                    className="
            h-8 w-8
            flex items-center justify-center
            rounded-full
            hover:bg-white/20
            transition
            group
          "
                >
                    <span
                        className="
              block
              transition-transform duration-300
              group-hover:rotate-90
            "
                    >
                        ✕
                    </span>
                </button>
            </div>
        </div>
    );
}
