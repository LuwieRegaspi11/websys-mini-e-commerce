import Header from "../components/header"
import {supabase} from "../supabase"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

function AddBook() {
    const navigate = useNavigate()

    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [genre, setGenre] = useState("");
    const [year, setYear] = useState(1997);
    const [price, setPrice] = useState(0);

    async function addBookToDatabase() {
        // checks the max ID
        const { data: maxIdData, error: maxIdError } = await supabase
            .from('books')
            .select('ID')
            .order('ID', { ascending: false })
            .limit(1);

        if (maxIdError) {
            console.error('Error fetching max ID:', maxIdError);
            return;
        }

        const newId = maxIdData.length > 0 ? maxIdData[0].ID + 1 : 1;


        const { data, error } = await supabase
            .from('books')
            .insert([
                {
                    ID: newId,
                    Title: title,
                    Author: author,
                    Genre: genre,
                    Year: year,
                    Price: price,
                    Buyer: null
                }
            ]);

        if (error) {
            console.error('Error adding book:', error);
        } else {
            console.log('Book added successfully:', data);
            navigate('/dashboard/admin/admin123')
        }
    }


    return (
        <>
            <Header />
            <div className="add-book-container">
                <h1>Add New Book</h1>

                <div className="add-book-form">
                    <label htmlFor="title">Title:</label>
                    <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} />

                    <label htmlFor="author">Author:</label>
                    <input type="text" id="author" value={author} onChange={(e) => setAuthor(e.target.value)} />

                    <label htmlFor="genre">Genre:</label>
                    <input type="text" id="genre" value={genre} onChange={(e) => setGenre(e.target.value)} />

                    <label htmlFor="year">Year:</label>
                    <input type="number" id="year" value={year} onChange={(e) => setYear(Number(e.target.value))} />

                    <label htmlFor="price">Price:</label>
                    <input type="number" id="price" value={price} onChange={(e) => setPrice(Number(e.target.value))} />

                    <button className="btn-add-book" onClick={() => addBookToDatabase()}>
                        Add Book
                    </button>
                </div>
            </div>
        </>
    )
}

export default AddBook