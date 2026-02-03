import { useState } from "react";
import Toast from "./Toast";

export function useToast() {
  const [toast, setToast] = useState(null);

  const showToast = (options) => {
    setToast({ ...options, id: Date.now() });
  };

  const ToastContainer = () =>
    toast ? (
      <Toast {...toast} onClose={() => setToast(null)} />
    ) : null;

  return { showToast, ToastContainer };
}
