import '../App.css'
function PostsList({ posts }) {
    if (posts.length === 0) {
        return <div>Пока нет сообщений...</div>;
    }
    const formatDate = (timestamp) => {
        return new Date(timestamp).toLocaleString("ru-RU");
    };

    return (
        <div>
            {posts.map((post) => (
                <div className="note" key={post.id}>
                    <p>
                        <span className="date">{formatDate(post.created_at)}</span>
                        <span className="name">{post.author}</span>
                    </p>
                    <p className="text">{post.text}</p>
                </div>
            ))}
        </div>
    );
}

export default PostsList;