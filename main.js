 function Main() {
    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
            <h1 style={{ color: '#fc84af' }}>Frontend: React Offline</h1>
            <p>Status: 200 OK</p>
            <p>Mappstruktur: <code>/react/</code> bekräftad.</p>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Main />);