function Card() {
    return(
        <div className="card">
            <img src="/images/avatar-jessica.jpeg" alt="profile" />
        <h2>Olukotun Olayemi Elijah</h2>
        <h4 className="location">London, United Kingdom </h4>
        <p>"front-end developer and avid reader."</p>

        <div className="social-links">
            <a href="https://github.com/unsualyemxy/banks-engine" 
            target="_blank"
            rel="noopener noreferrer"
            >
              <button>Github</button>
            </a>
            <a href="https://www.instagram.com/theunsualyemzy?igsh=YzljYTk1ODg3Zg=="
            target="_blank"
            rel="noopener noreferrer"
            >
                <button>Instagram</button>
            </a>
            <a href="https://www.upwork.com/freelancers/~017dbac29881d13097"
            target="_blank"
            rel="noopener noreferrer">
                <button>UPwork</button>
            </a>
            <a href="https://x.com/theunsualyemxy?t=vHCYa8LfyOoMVx5qA2hOQg&s=08"
            target="_blank"
            rel="noopener noreferrer"
            >
                <button>Twitter</button>
             </a>
           <a href="https://www.facebook.com/profile.php?id=100077145522750"
           target="_blank"
           rel="noopener noreferrer"
           >
             <button>Facebook</button>
           </a>
        </div>
        </div>
    )
}

export default Card