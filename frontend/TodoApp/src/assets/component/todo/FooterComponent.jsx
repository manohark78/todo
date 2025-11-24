

export default function FooterComponent() {
    return (
        <footer className="footer">
            
            <div>
                <hr />
                <div className='footer-container' >
                 <p> &copy; {new Date().getFullYear()} TodoApp</p>
                </div>
            </div>
        </footer>
    );
}