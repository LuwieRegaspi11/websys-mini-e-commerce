import { useEffect, useState } from "react"
import Header from "../components/header"
import { supabase } from "../supabase"
import { useNavigate, useParams } from "react-router-dom"

type Books = {
    ID: number
    Title: string
    Author: string
    Genre: string
    Year: number
    Price: number
    Buyer: string
}


function PurchasedBooks() {
    const navigate = useNavigate()
    const { username, password } = useParams()
    const [books, setBooks] = useState<Books[]>([])

    function returnRoute() {
        navigate(`/dashboard/${username}/${password}`)
    }

    async function fetchBooks() {
        const { data, error } = await supabase
            .from('books')
            .select()

        if (error) {
            console.error('Error fetching books:', error)
        } else {
            const availableBooks = data?.filter((book) => book.Buyer !== null) || []
            setBooks(availableBooks)
        }
    }

    useEffect(() => {
        fetchBooks()
    }, [])

    return (
        <>
            <Header />
            <div className="dashboard-container">
                <div className="dashboard-container-header">
                    <h1>Purchased Books</h1>
                    <button className="btn-purchases" onClick={() => returnRoute()}>
                        Return
                    </button>
                </div>

                <div className="books-grid">
                    {books.map((book) => (
                        <div key={book.ID} className="book-card">
                            <h2>{book.Title}</h2>
                            <p><strong>Author:</strong> {book.Author}</p>
                            <p><strong>Genre:</strong> {book.Genre}</p>
                            <p><strong>Year:</strong> {book.Year}</p>
                            <p><strong>Price:</strong> ₱{book.Price}</p>
                            <p><strong>Bought by:</strong> {book.Buyer}</p>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default PurchasedBooks