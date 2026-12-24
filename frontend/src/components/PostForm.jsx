import { useState } from 'react';

function PostForm({ onCreate, loading }) {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        const success = await onCreate({
            name: name.trim(),
            description: description.trim()
        });

        if (success) {
            setName('');
            setDescription('');
        }
    };

    return (
        <form className="post-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Nombre"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={50}
                required
            />

            <input
                type="text"
                placeholder="Descripción"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
            />

            <button type="submit" disabled={loading}>
                {loading ? 'Creando...' : 'Crear'}
            </button>
        </form>
    );
}

export default PostForm;
