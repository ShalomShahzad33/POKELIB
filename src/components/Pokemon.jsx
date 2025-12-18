import {useEffect, useState} from "react";

const Pokemon = ({query}) => {

    const [pokemon, setPokemon] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
        const getPokemon = async () => {
            try {

                setLoading(true)
                setError(null)

                const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${query}`)

                if (!res.ok) {
                    throw new Error("Could not fetch pokemon!")
                }

                const data = await res.json()
                setPokemon(data)
                setLoading(false)
                console.log(data)
            } catch (error) {
                setLoading(false)
                setError(error.message)
            }
        }

        if(query){
            getPokemon()
        }

    }, [query])

    return (
        <main className="text-center mt-6">
            <h1 className="text-6xl bg-linear-to-b from-red-700 to-white from-50% to-50% bg-clip-text text-transparent mb-4">POKELIB</h1>
            {loading && <div>Loading...</div>}
            {error && <div>{error}</div>}
            {
                pokemon && <div>
                    <h1>Name: {pokemon.name}</h1>
                    <div>Height: {pokemon.height}</div>
                    <div>Weight: {pokemon.weight}</div>
                    <div>Base Experience: {pokemon.base_experience}</div>
                </div>
            }
        </main>
    )
}
export default Pokemon
