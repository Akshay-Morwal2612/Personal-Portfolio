import { DotArrowRight } from 'iconoir-react';

const About = () => {
    return (
        <section className='about' id='about'>
            <div className="about-image">
                <img src="/img1.png" alt="Illustration of a developer working at a laptop" />
            </div>
            <div className="about-content">
                <span className="about-eyebrow">About Me</span>
                <h2>Akshay Morwal</h2>
                <p>
                    <span className='arrow-icon'><DotArrowRight color="#d9ff83" width={40} height={40} /></span>
                    I'm a Computer Engineering student interested in programming and web development.
                    I work with HTML, CSS, JavaScript, Python, C, and React, and I enjoy learning through practical projects.
                    <br /><strong>My goal:</strong> To continue improving my development skills and build useful applications.
                </p>
            </div>
        </section>
    )
}

export default About
