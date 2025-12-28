import Input from "../../atoms/Inputs/Input"


const SearchInput = () => {
  return (
    <div className="border-2 w-96 bg-white rounded-lg h-10 flex items-center">
      <Input
        type="search"
        placeholder="Search..."
        className="w-full h-full px-3 outline-none bg-transparent text-black"
      />
    </div>
  )
}

export default SearchInput
