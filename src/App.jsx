import {useState} from "react";
import Search from "./components/Search.jsx";
import Pokemon from "./components/Pokemon.jsx";

const App = () => {

    const [search, setSearch] = useState('')
    const [query, setQuery] = useState('')

    const handleChange = (e) => {
        setSearch(e.target.value)
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setQuery(search.toLowerCase())
    }

    return (
        <>
            <div>App</div>
            <Search handleSubmit={handleSubmit} search={search} handleChange={handleChange} />
            <Pokemon query={query} />
        </>
    )
}
export default App
