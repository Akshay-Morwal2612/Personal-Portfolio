import { useState } from 'react'
import { useForm, ValidationError } from '@formspree/react'
import { Github, Linkedin } from 'iconoir-react'
import {
  ArrowUpRight,
  Copy,
  ExternalLink,
  List,
  Mail,
  MapPin,
  MessageCircle,
  PencilLine,
  Send,
  User,
} from 'lucide-react'

const emailAddress = 'akshay.morwal2612@gmail.com'

const Contact = () => {
  const [copyStatus, setCopyStatus] = useState('')
  const [state, handleSubmit] = useForm('xjyrbedv')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress)
      setCopyStatus('Email copied')
    } catch {
      setCopyStatus('Could not copy email. You can select the address above.')
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <div className="contact-copy">
          <span className="contact-tag">
            <span className="contact-tag-dot" aria-hidden="true" />
            Let&apos;s connect
          </span>

          <h2 className="contact-title">
            Have a <span>project</span> in mind?
          </h2>

          <p className="contact-description">
            I&apos;m always interested in learning, building projects, and
            connecting with people. Feel free to get in touch!
          </p>

          <div className="contact-links">
            <div className="contact-link-card">
              <span className="contact-link-icon">
                <Mail aria-hidden="true" />
              </span>

              <span className="contact-link-copy">
                <strong>Email</strong>
                <a href={`mailto:${emailAddress}`}>{emailAddress}</a>
              </span>

              <button
                className="contact-icon-button"
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title="Copy email"
              >
                <Copy aria-hidden="true" />
              </button>
            </div>

            {copyStatus && (
              <span className="contact-copy-status" role="status">
                {copyStatus}
              </span>
            )}

            <a
              className="contact-link-card contact-link-card--anchor"
              href="https://github.com/Akshay-Morwal2612"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-link-icon contact-link-icon--light">
                <Github aria-hidden="true" />
              </span>

              <span className="contact-link-copy">
                <strong>GitHub</strong>
                <span>View my projects and code</span>
              </span>

              <ExternalLink
                className="contact-external-icon"
                aria-hidden="true"
              />
            </a>

            <a
              className="contact-link-card contact-link-card--anchor"
              href="https://www.linkedin.com/in/akshay-morwal-9853b6392"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-link-icon contact-link-icon--light">
                <Linkedin aria-hidden="true" />
              </span>

              <span className="contact-link-copy">
                <strong>LinkedIn</strong>
                <span>Connect professionally</span>
              </span>

              <ExternalLink
                className="contact-external-icon"
                aria-hidden="true"
              />
            </a>

            <div className="contact-link-card">
              <span className="contact-link-icon">
                <MapPin aria-hidden="true" />
              </span>

              <span className="contact-link-copy">
                <strong>Location</strong>
                <span>Gujarat, India</span>
              </span>
            </div>
          </div>

          <div className="contact-footer">
            <a className="contact-cta" href={`mailto:${emailAddress}`}>
              Let&apos;s talk <ArrowUpRight aria-hidden="true" />
            </a>

            <span className="contact-availability">
              <span aria-hidden="true" />
              Open to collaboration
            </span>
          </div>
        </div>

        <div className="contact-form-card">
          <div className="contact-form-heading">
            <MessageCircle aria-hidden="true" />
            <div>
              <h3>Send a Message</h3>
              <p>I&apos;ll get back to you as soon as possible.</p>
            </div>
          </div>

          {state.succeeded ? (
            <p role="status">
              Thank you! Your message has been sent successfully.
            </p>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <label className="contact-field">
                  <User aria-hidden="true" />
                  <span className="sr-only">Your name</span>
                  <input
                    name="name"
                    type="text"
                    placeholder="Your Name"
                    autoComplete="name"
                    required
                  />
                </label>

                <label className="contact-field">
                  <Mail aria-hidden="true" />
                  <span className="sr-only">Your email</span>
                  <input
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    autoComplete="email"
                    required
                  />
                </label>
              </div>

              <ValidationError
                prefix="Email"
                field="email"
                errors={state.errors}
              />

              <label className="contact-field">
                <List aria-hidden="true" />
                <span className="sr-only">Subject</span>
                <input
                  name="subject"
                  type="text"
                  placeholder="Subject"
                  required
                />
              </label>

              <label className="contact-field contact-field--message">
                <PencilLine aria-hidden="true" />
                <span className="sr-only">Your message</span>
                <textarea
                  name="message"
                  placeholder="Your Message..."
                  rows="4"
                  required
                />
              </label>

              <ValidationError
                prefix="Message"
                field="message"
                errors={state.errors}
              />

              <button
                className="contact-submit"
                type="submit"
                disabled={state.submitting}
              >
                <Send aria-hidden="true" />
                {state.submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact
