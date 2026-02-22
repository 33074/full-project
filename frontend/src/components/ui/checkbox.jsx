import * as React from "react"

const Checkbox = React.forwardRef(({ className, checked, onCheckedChange, ...props }, ref) => (
  <input
    type="checkbox"
    ref={ref}
    checked={checked}
    onChange={(e) => onCheckedChange(e.target.checked)}
    className={`h-5 w-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500/20 cursor-pointer ${className}`}
    {...props}
  />
))
Checkbox.displayName = "Checkbox"

export { Checkbox }
