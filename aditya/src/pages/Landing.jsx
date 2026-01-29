function Landing({onNavigate}){
    return(
        <div style={{ padding: "20px", }}>
             <h1 style={{ color: "black" }}>Welcome to Our Application</h1>
             <nav style={{display:"flex",gap:"15px",marginBottom:"20px"}}>
             <button onClick={() => onNavigate("home")}>Home</button>
             <button onClick={() => onNavigate("about")}>About</button>
             <button onClick={() => onNavigate("contact")}>Contact Us</button>
             <button onClick={() => onNavigate("dashboard")}>Dashboard</button>
             <button onClick={() => onNavigate("login")}>Login</button>
             <button onClick={() => onNavigate("register")}>Register</button>
             </nav>

                <p style={{ color: "black" }}>This is the landing page of our application. Please navigate using the buttons above.</p> 
             </div>             
    )
}
export default Landing;
