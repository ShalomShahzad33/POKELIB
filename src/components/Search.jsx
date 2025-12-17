const Search = ({handleSubmit, handleChange, search}) => {

    return (
        <section className="p-6">
            <form onSubmit={handleSubmit} className=" text-white h-10 text-center flex justify-center items-center gap-10 p-6">
                <input type="text" placeholder="Enter name of Pokemon" onChange={handleChange} value={search} className="border-1 py-2 px-4 rounded-xl" />
                <button type="submit">Submit</button>
            </form>
        </section>
    )
}
export default Search
