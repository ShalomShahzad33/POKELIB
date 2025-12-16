import {useState} from "react";
import Search from "./components/Search.jsx";

const App = () => {

    const [search, setSearch] = useState('')

    const handleChange = (e) => setSearch(e.target.value)

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(search)
    }

    return (
        <>
            <div>App</div>
            <Search handleSubmit={handleSubmit} search={search} handleChange={handleChange} />
        </>
    )
}
export default App
