import SearchInput from "../../molecules/SearchInput/SearchInput"
import HeaderIcons from "../../molecules/HeaderIcons/HeaderIcons"
import { Menu } from "lucide-react"

const Header = ({ onToggle }) => {
  return (
    <header className="sticky top-0 z-50 h-16 px-6 bg-black text-white flex items-center justify-between">
      <div className="flex items-center gap-4 font-bold text-xl">
        <button onClick={onToggle}>
          <Menu size={22} />
        </button>
        Logistics
      </div>

      <SearchInput />
      <HeaderIcons />
    </header>
  )
}


export default Header
