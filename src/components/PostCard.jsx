function PostCard({ post }) {
    return (
        <div style={styles.card}>
            <h3 style={styles.title}>{post.title}</h3>
            <p style={styles.body}>{post.body}</p>
        </div>
    )
}

const styles = {
    card: {
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '12px',
        backgroundColor: '#fff',
        boxShadow: '0 2px 4px rgba(0,0,0,0.08)'
    },
    title: {
        margin: '0 0 8px 0',
        textTransform: 'capitalize',
        color: '#2c3e50'
    },
    body: {
        margin: 0,
        color: '#555',
        fontSize: '14px'
    }
}

export default PostCard