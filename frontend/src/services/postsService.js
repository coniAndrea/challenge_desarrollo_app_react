const API_URL = import.meta.env.VITE_API_URL;

// Obtener todos los posts
export const getPosts = async () => {
    const response = await fetch(`${API_URL}/posts`);

    if (!response.ok) {
        throw new Error('Error al obtener los posts');
    }

    return await response.json();
};

// Crear un post
export const createPost = async (post) => {
    const response = await fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(post)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Error al crear el post');
    }

    return data;
};

// Eliminar un post
export const deletePost = async (id) => {
    const response = await fetch(`${API_URL}/posts/${id}`, {
        method: 'DELETE'
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Error al eliminar el post');
    }

    return data;
};
