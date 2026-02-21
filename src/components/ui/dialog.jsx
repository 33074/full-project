import * as React from "react"
import { X } from "lucide-react"

const Dialog = ({ open, onOpenChange, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl bg-white rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        {children}
      </div>
    </div>
  );
};

const DialogContent = ({ children, className }) => (
  <div className={`p-10 ${className}`}>{children}</div>
);

const DialogHeader = ({ children }) => (
  <div className="flex flex-col space-y-1.5 text-left mb-6">{children}</div>
);

const DialogTitle = ({ children }) => (
  <h2 className="text-2xl font-black text-slate-900 leading-none tracking-tight">
    {children}
  </h2>
);

export { Dialog, DialogContent, DialogHeader, DialogTitle }
