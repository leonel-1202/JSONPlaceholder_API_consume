import useFetch from '../hooks/useFetch'
import PostCard from './PostCard'

function PostList() {
    const { data: posts, loading, error, refetch } = useFetch(
        'https://jsonplaceholder.typicode.com/posts'
    )

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.heading}> 📋 Lista de Posts </h1>
                <button onClick={refetch} style={styles.button}>
                    Recargar
                </button>
            </div>
            
            {loading && <p style={styles.msg}> Cargando posts... </p>}
            {error && <p style={styles.error}>❌ {error}</p>}

            {posts && posts.map(post => (
                <PostCard key={post.id} post={post} />
            ))}
        </div>
    )
}

const styles = {
    container: { maxWidth: '700px', margin: '0 auto', padding: '20px' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    heading: { color: '#2c3e50' },
    button: {
    padding: '8px 16px',
    backgroundColor: '#27ae60',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px'
},
    msg: { color: '#888', textAlign: 'center' },
    error: { color: 'red', textAlign: 'center' }
}

export default PostList