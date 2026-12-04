import { Mail } from 'iconoir-react';
import { Linkedin } from 'iconoir-react';
import { Github } from 'iconoir-react';


const Navbar = () => {
  return (

    <div className="navbar">
        <div className="logo">
            <img src="./public/logo.png" alt="LOGO" />
        </div>

        <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
        </div>

        <div className="connect">
            <a href="#contact"><Mail /></a>
            <a href="https://www.linkedin.com/in/akshay-morwal-9853b6392" target="_blank" rel="noopener noreferrer"><Linkedin /></a>
            <a href="https://github.com/Akshay-Morwal2612" target="_blank" rel="noopener noreferrer"><Github /></a>
        </div>
        
    </div>
    
)}

export default Navbar
