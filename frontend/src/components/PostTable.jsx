function PostTable({ posts, onDelete }) {
    return (
        <table className="post-table">
            <thead>
                <tr>
                    <th>Nombre</th>
                    <th>Descripción</th>
                    <th>Acción</th>
                </tr>
            </thead>

            <tbody>
                {posts.length === 0 ? (
                    <tr>
                        <td colSpan="3" className="empty-message">
                            No se encontraron publicaciones
                        </td>
                    </tr>
                ) : (
                    posts.map((post) => (
                        <tr key={post.id}>
                            <td>{post.name}</td>
                            <td>{post.description}</td>
                            <td>
                                <button
                                    className="btn-delete"
                                    onClick={() => onDelete(post.id)}
                                >
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))
                )}
            </tbody>
        </table>
    );
}

export default PostTable;
