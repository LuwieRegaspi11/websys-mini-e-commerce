import { useNavigate, useParams } from 'react-router-dom'
import Header from '../components/header'
import { supabase } from '../supabase'
import { useEffect, useState } from 'react'

type Books = {
    ID: number
    Title: string
    Author: string
    Genre: string
    Year: number
    Price: number
    Buyer: string
}

function Dashboard() {
    const navigate = useNavigate()
    const { username } = useParams()
    const [books, setBooks] = useState<Books[]>([])

    

    function bookInformationRoute(id: number, username: string) {
        navigate(`/book/${username}/${id}`)
    }

    async function fetchBooks() {
        const { data, error } = await supabase
            .from('books')
            .select('*')

        if (error) {
            console.error('Error fetching books:', error)
        } else {
            setBooks(data || [])
        }
    }

    useEffect(() => {
        fetchBooks()
    }, [books])

    return (
        <>
            <Header />
            <div className="dashboard-container">
                <h1>Available Books</h1>
                <div className="books-grid">
                    {books.map((book) => (
                        // Display book details in a card format
                        <div key={book.ID} className="book-card">
                            <h2>{book.Title}</h2>
                            <p><strong>Author:</strong> {book.Author}</p>
                            <p><strong>Genre:</strong> {book.Genre}</p>
                            <p><strong>Year:</strong> {book.Year}</p>
                            <p><strong>Price:</strong> ${book.Price}</p>
                            <button className="btn-buy" onClick={() => bookInformationRoute(book.ID, username || "")}>
                                Buy Now
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default Dashboard