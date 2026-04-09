"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

interface CalendlyModalProps {
  isOpen: boolean;
  onClose: () => void;
  url: string;
}

export const CalendlyModal = ({ isOpen, onClose, url }: CalendlyModalProps) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-[95%] max-w-6xl h-[700px] max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full h-full bg-[#1a1a2e] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 z-10 flex items-center justify-center w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 transition border border-white/20 cursor-pointer"
          >
            <X className="h-5 w-5 text-white" />
          </button>
          <iframe
            src={url}
            width="100%"
            height="100%"
            frameBorder="0"
            title="Schedule Consultation"
          />
        </div>
      </div>
    </div>,
    document.body
  );
};
