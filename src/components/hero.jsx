import { DotArrowRight } from 'iconoir-react';
import { ArrowUpRight } from 'iconoir-react';



const Hero = () => {
  return (
    <section className="hero" id='home'>
      <div className="central-top-line"></div>
      <div className="hero-content">
        <p className="hero-eyebrow">HELLO, I’M</p>
        <h1>Akshay Morwal</h1>
        <h3>Developer In Progress.</h3>
        <p style={{ paddingBottom: '25px' }}><span className='arrow-icon'><DotArrowRight color="#d9ff83" width={40} height={40} /></span>
          I love creating things with code, experimenting with new ideas, and developing digital experiences that make a difference.</p>

        <a className="hero-btn" href="#projects">
          Explore My Work
          <ArrowUpRight color="currentColor" strokeWidth={3} width={25} height={25} />
        </a>
      </div>

      <div className="code-editor">
        <div className="code-card" aria-label="Code example">
          <div className="code-card-header">
            <div className="window-controls" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <span className="code-card-filename"></span>
            <span className="code-card-language">JavaScript</span>
          </div>
          <pre className="code-block"><code>
            <span className="code-line"><span className="line-number">1</span><span className="token-keyword">const</span> <span className="token-variable">developer</span> <span className="token-punctuation">=</span> <span className="token-punctuation">{'{'}</span></span>
            <span className="code-line"><span className="line-number">2</span>  <span className="token-property">name</span><span className="token-punctuation">:</span> <span className="token-string">"Akshay Morwal"</span><span className="token-punctuation">,</span></span>
            <span className="code-line"><span className="line-number">3</span>  <span className="token-property">role</span><span className="token-punctuation">:</span> <span className="token-string">"Frontend Developer"</span><span className="token-punctuation">,</span></span>
            <span className="code-line"><span className="line-number">4</span>  <span className="token-property">skills</span><span className="token-punctuation">:</span> <span className="token-punctuation">[</span></span>
            <span className="code-line"><span className="line-number">5</span>    <span className="token-string">"React"</span><span className="token-punctuation">,</span> <span className="token-string">"JavaScript"</span><span className="token-punctuation">,</span></span>
            <span className="code-line"><span className="line-number">6</span>    <span className="token-string">"Python"</span><span className="token-punctuation">,</span> <span className="token-string">"UI Design"</span></span>
            <span className="code-line"><span className="line-number">7</span>  <span className="token-punctuation">],</span></span>
            <span className="code-line"><span className="line-number">8</span>  <span className="token-property">passion</span><span className="token-punctuation">:</span> <span className="token-string">"Practicing and Improving Myself"</span></span>
            <span className="code-line"><span className="line-number">9</span><span className="token-punctuation">{'}'}</span><span className="token-punctuation">;</span></span>
          </code></pre>
          <div className="code-card-footer">
            <span><span className="status-dot"></span></span>
            <span>UTF-8</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
