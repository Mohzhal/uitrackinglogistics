import SearchInput from "../../molecules/SearchInput/SearchInput"
import HeaderIcons from "../../molecules/HeaderIcons/HeaderIcons"
import { Menu } from "lucide-react"

const Header = ({ onToggle }) => {
  return (
    <header className="p-5 px-7 flex items-center justify-between bg-black text-white">
      <div className="font-bold text-4xl flex items-center gap-5">
        <button onClick={onToggle}>
          <Menu size={30} />
        </button>
        Logistics
      </div>

      <SearchInput />
      <HeaderIcons />
    </header>
  )
}

export default Header
