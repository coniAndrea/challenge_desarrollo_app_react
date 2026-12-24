import { useState, useEffect } from 'react';

import PostTable from '../components/PostTable';
import PostForm from '../components/PostForm';

import {
    getPosts,
    createPost,
    deletePost
} from '../services/postsService';

function Home() {
    const [posts, setPosts] = useState([]);
    const [searchName, setSearchName] = useState('');
    const [filter, setFilter] = useState('');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    // Listar publicaciones
    const loadPosts = async () => {
        try {
            setError('');
            const data = await getPosts();
            setPosts(data);
        } catch (error) {
            setError(error.message);
        }
    };

    useEffect(() => {
        loadPosts();
    }, []);

    // Buscar por nombre
    const handleSearch = (e) => {
        e.preventDefault();
        setFilter(searchName.trim().toLowerCase());
    };

    // Limpiar filtros
    const handleClear = () => {
        setSearchName('');
        setFilter('');
    };

    // Aplicar filtro
    const filteredPosts = posts.filter((post) =>
        post.name.toLowerCase().includes(filter)
    );

    // Crear publicación
    const handleCreate = async (post) => {
        try {
            setLoading(true);
            setError('');
            setMessage('');

            const newPost = await createPost(post);

            setPosts((currentPosts) => [
                ...currentPosts,
                newPost
            ]);

            setMessage('Publicación creada correctamente.');
            setFilter('');
            setSearchName('');

            return true;

        } catch (error) {
            setError(error.message);
            return false;

        } finally {
            setLoading(false);
        }
    };

    // Eliminar publicación
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            '¿Estás seguro de eliminar esta publicación?'
        );

        if (!confirmed) return;

        try {
            setError('');
            setMessage('');

            await deletePost(id);

            setPosts((currentPosts) =>
                currentPosts.filter((post) => post.id !== id)
            );

            setMessage('Publicación eliminada correctamente.');

        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <main className="home-container">

            <h1>Lista de publicaciones</h1>

           <form className="search-form" onSubmit={handleSearch}>
                <input
                    type="text"
                    placeholder="Filtro de Nombre"
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                />

                <button type="submit">
                    Buscar
                </button>

                <button
                    type="button"
                    onClick={handleClear}
                >
                    Limpiar filtros
                </button>
            </form>

            {/* Mensajes */}
            {error && (
                <p className="error-message">{error}</p>
            )}

            {message && (
                <p className="success-message">{message}</p>
            )}

            {/* Listado */}
            <PostTable
                posts={filteredPosts}
                onDelete={handleDelete}
            />

            {/* Formulario */}
            <PostForm
                onCreate={handleCreate}
                loading={loading}
            />

        </main>
    );
}

export default Home;
