const Search = ({handleSubmit, handleChange, search}) => {

    return (
        <>
            <form onSubmit={handleSubmit}>
                <input type="text" onChange={handleChange} value={search} />
                <button type="submit">Submit</button>
            </form>
        </>
    )
}
export default Search
