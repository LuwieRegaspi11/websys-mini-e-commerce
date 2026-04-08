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
    Buyer: string | null
}

function Dashboard() {
    const navigate = useNavigate()
    const { username, password } = useParams()
    const [books, setBooks] = useState<Books[]>([])
    const [recentPurchases, setRecentPurchases] = useState<Books[]>([])

    function bookInformationRoute(id: number, username: string) {
        navigate(`/book/${username}/${id}`)
    }

    function purchasedBooksRoute() {
        navigate(`/purchased/${username}/${password}`)
    }

    async function fetchBooks() {
        const { data, error } = await supabase
            .from('books')
            .select('*')

        if (error) {
            console.error('Error fetching books:', error)
        } else {
            const availableBooks = data?.filter((book) => book.Buyer === null) || []
            setBooks(availableBooks)
        }
    }

    async function fetchRecentPurchases() {
        const { data, error } = await supabase
            .from('books')
            .select('*')
            .not('Buyer', 'is', null) // only books with a Buyer
            .order('created_at', { ascending: false }) // requires created_at column

        if (error) {
            console.error('Error fetching purchases:', error)
        } else {
            setRecentPurchases(data || [])
        }
    }

    function addBook() {
        navigate('/addBook')
    }

    useEffect(() => {
        fetchBooks()
    }, [])

    const isAdmin = username === "admin" && password === "admin123"

    return (
        <>
            <Header />
            <div className="dashboard-container">
                <div className="dashboard-container-header">
                    <h1>Available Books</h1>

                    {isAdmin && (
                        <div className="admin-buttons">
                            <button className="btn-add" onClick={() => addBook()}>
                                Add Book
                            </button>
                            <button className="btn-purchases" onClick={() => purchasedBooksRoute()}>
                                View Recent Purchases
                            </button>
                        </div>
                    )}
                </div>

                <div className="books-grid">
                    {books.map((book) => (
                        <div key={book.ID} className="book-card">
                            <h2>{book.Title}</h2>
                            <p><strong>Author:</strong> {book.Author}</p>
                            <p><strong>Genre:</strong> {book.Genre}</p>
                            <p><strong>Year:</strong> {book.Year}</p>
                            <p><strong>Price:</strong> ₱{book.Price}</p>
                            <button
                                className="btn-buy"
                                onClick={() => bookInformationRoute(book.ID, username || "")}
                            >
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
