import * as React from "react"

const Select = ({ children, value, onValueChange }) => (
  <div className="relative w-full">
    <select 
      value={value} 
      onChange={(e) => onValueChange(e.target.value)}
      className="flex h-12 w-full items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-600 outline-none focus:ring-2 focus:ring-emerald-500/10 transition-all appearance-none cursor-pointer"
    >
      {children}
    </select>
    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
      <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
        <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
      </svg>
    </div>
  </div>
)

const SelectContent = ({ children }) => <>{children}</>
const SelectItem = ({ value, children }) => <option value={value} className="font-bold">{children}</option>
const SelectTrigger = ({ children }) => <>{children}</>
const SelectValue = ({ placeholder }) => <option value="" disabled>{placeholder}</option>

export { Select, SelectContent, SelectItem, SelectTrigger, SelectValue }
