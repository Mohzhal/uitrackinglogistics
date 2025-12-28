const Badge = ({ children, className }) => (
  <span className={`px-3 py-0.5 rounded-full text-xs font-semibold ${className}`}>
    {children}
  </span>
)

export default Badge
