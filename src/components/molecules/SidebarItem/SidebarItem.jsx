const SidebarItem = ({
  icon,
  title,
  active,
  onClick,
  collapsed,
}) => {
  return (
    <li
      onClick={onClick}
      className={`
        flex items-center gap-4 p-3 rounded-lg cursor-pointer
        transition-all duration-200
        ${active ? "bg-black text-white" : "text-black hover:bg-black hover:text-white"}
      `}
    >
      <span className="min-w-[30px]">{icon}</span>

      <span
        className={`
          whitespace-nowrap transition-all duration-300
          ${collapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100"}
        `}
      >
        {title}
      </span>
    </li>
  )
}

export default SidebarItem
