import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../supabase'
import Header from '../components/header'

type Books = {
    id: number
    Title: string
    Author: string
    Genre: string
    Year: number
    Price: number
    Buyer: string
}

function BookInformation() {
    const navigate = useNavigate()
    const { id, username } = useParams()
    const [book, setBook] = useState<Books | null>(null)

    function returnRoute() {
        navigate(`/dashboard/${username}`)
    }

    //async function for purchasing books
    const purchaseBook = async () => {
        const { data, error } = await supabase
            .from('books')
            .update({ Buyer: username })
            .eq('ID', book.id)

        if (error) {
            console.error('Error purchasing book:', error)
        } else {
            alert('Book purchased successfully!')
            returnRoute()
        }
    }

    async function fetchBook() {
        const { data, error } = await supabase
            .from('books')
            .select('*')
            .eq('ID', id)
            .single()

        if (error) {
            console.error('Error fetching book:', error)
        } else {
            setBook(data)
        }
    }

    useEffect(() => {
        fetchBook()
    }, [id])

    if (!book) {
        return <p>Loading...</p>
    }

    return (
        <>
            <Header />
            <div className="book-information-card">
                <button className="btn-back" onClick={() => returnRoute()}>
                    <i className="fa-solid fa-arrow-left"></i> Back to Dashboard
                </button>
                <h2>{book.Title}</h2>
                <p><strong>Author:</strong> {book.Author}</p>
                <p><strong>Genre:</strong> {book.Genre}</p>
                <p><strong>Year:</strong> {book.Year}</p>
                <p><strong>Price:</strong> ${book.Price}</p>
                <button className="btn-buy" onClick={() => purchaseBook()}>
                    Buy Now
                </button> 
            </div>
        </>
    )
}

export default BookInformation