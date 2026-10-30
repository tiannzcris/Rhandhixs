import { useCallback, useEffect, useState } from 'react'
import {
  assessments,
  awards,
  education,
  practices,
  presenter,
  profile,
  projects,
  seminars,
} from './content'
import type { MediaItem } from './content'
import Header from './components/Header'
import Icon from './components/Icon'
import MediaPreview from './components/MediaPreview'
import MediaViewer from './components/MediaViewer'
import Contact from './components/Contact'

function SectionHeading({
  number,
  label,
  title,
  description,
}: {
  number: string
  label: string
  title: React.ReactNode
  description?: string
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">
          <span>{number} /</span> {label}
        </p>
        <h2>{title}</h2>
      </div>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

export default function App() {
  const [media, setMedia] = useState<MediaItem | null>(null)
  const closeMedia = useCallback(() => setMedia(null), [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (isIntersecting) {
            target.classList.add('revealed')
            observer.unobserve(target)
          }
        })
      },
      { threshold: 0.08 },
    )
    document.querySelectorAll('.reveal').forEach((element) => {
      element.classList.add('will-reveal')
      observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <section
          className="hero"
          id="home"
          tabIndex={-1}
          aria-labelledby="hero-title"
        >
          <div className="container">
            <div className="hero-topline">
              <p className="eyebrow">
                <span className="status-dot" /> A student portfolio
              </p>
              <span className="hero-place">
                Guinobatan, Albay · Philippines
              </span>
            </div>
            <div className="hero-grid">
              <div className="hero-copy">
                <p className="hero-greeting">
                  A little curiosity. A different perspective.
                </p>
                <h1 id="hero-title">
                  Randy Jr. D.
                  <br />
                  <em>Racadag.</em>
                  <span className="name-dot" aria-hidden="true">
                    ✳
                  </span>
                </h1>
                <p className="hero-role">{profile.role}</p>
                <p className="hero-intro">{profile.intro}</p>
                <div className="hero-actions">
                  <a className="button button-primary" href="#projects">
                    View My Work <Icon name="arrow" />
                  </a>
                  <a className="button button-secondary" href="#contact">
                    Get in Touch <Icon name="arrow" />
                  </a>
                </div>
                <div className="hero-note">
                  <span className="small-line" />
                  <span>Learning, creating, and finding my perspective.</span>
                </div>
              </div>
              <figure className="portrait">
                <div className="portrait-image">
                  <img
                    src={profile.portrait.src}
                    width={profile.portrait.width}
                    height={profile.portrait.height}
                    alt={profile.portrait.alt}
                    fetchPriority="high"
                  />
                </div>
                <figcaption>
                  <span>Randy, beyond the classroom.</span>
                  <span aria-hidden="true">↗</span>
                </figcaption>
                <span className="portrait-tag">
                  IT student
                  <br />
                  <em>with a creative side.</em>
                </span>
              </figure>
            </div>
            <div className="hero-bottom">
              <span>Technology meets visual storytelling.</span>
              <a href="#about">
                Explore my story <Icon name="down" />
              </a>
            </div>
          </div>
        </section>

        <section
          className="about section-dark section-pad"
          id="about"
          tabIndex={-1}
          aria-labelledby="about-title"
        >
          <div className="container about-grid reveal">
            <div>
              <p className="eyebrow">
                <span>01 /</span> A little about me
              </p>
              <h2 id="about-title">
                Curiosity is
                <br />
                <em>where it starts.</em>
              </h2>
              <div className="about-copy">
                <p>{profile.about}</p>
                <p>{profile.aboutClosing}</p>
              </div>
              <dl className="profile-facts">
                <div>
                  <dt>Based in</dt>
                  <dd>{profile.location}</dd>
                </div>
                <div>
                  <dt>Studying</dt>
                  <dd>{profile.degree}</dd>
                </div>
                <div>
                  <dt>At</dt>
                  <dd>{profile.school}</dd>
                </div>
              </dl>
            </div>
            <div className="practice">
              <p className="eyebrow">Areas of practice</p>
              <p className="practice-intro">
                Ways I put ideas into practice through academic work.
              </p>
              <ol>
                {practices.map((practice, index) => (
                  <li key={practice}>
                    <span className="practice-number">0{index + 1}</span>
                    <span>{practice}</span>
                    <Icon name="arrow" />
                  </li>
                ))}
              </ol>
              <span className="practice-footer">
                A work in progress, in the best way.
              </span>
            </div>
          </div>
        </section>

        <section
          className="education section-pad"
          id="education"
          tabIndex={-1}
          aria-label="Education"
        >
          <div className="container reveal">
            <SectionHeading
              number="02"
              label="Education"
              title={
                <>
                  The learning <em>journey.</em>
                </>
              }
              description="The classrooms and chapters that have shaped my education so far."
            />
            <ol className="timeline">
              {education.map((entry) => (
                <li
                  key={entry.years}
                  className={entry.current ? 'current' : ''}
                >
                  <div className="timeline-years">
                    {entry.years}
                    {entry.current && (
                      <span className="current-label">In progress</span>
                    )}
                  </div>
                  <div className="timeline-marker" />
                  <div className="timeline-content">
                    <h3>{entry.school}</h3>
                    <p>{entry.study}</p>
                    {entry.note && (
                      <span className="timeline-note">{entry.note}</span>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="projects section-pad"
          id="projects"
          tabIndex={-1}
          aria-label="Creative projects"
        >
          <div className="container">
            <div className="reveal">
              <SectionHeading
                number="03"
                label="Selected creative work"
                title={
                  <>
                    Ideas, brought <em>to life.</em>
                  </>
                }
                description="A selection of classroom assignments in branding, promotional content, and cinematic storytelling."
              />
            </div>
            <article className="featured-project reveal">
              <MediaPreview
                item={projects[0]}
                onOpen={setMedia}
                className="design-board"
                label="Explore the design board"
              />
              <div className="featured-project-info">
                <div className="project-label">
                  <span>01</span>
                  <p className="eyebrow">{projects[0].category}</p>
                </div>
                <h3>{projects[0].title}</h3>
                <p>{projects[0].caption}</p>
                <div className="tags">
                  {projects[0].tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <button
                  className="text-link"
                  type="button"
                  onClick={() => setMedia(projects[0])}
                >
                  View complete artwork <Icon name="arrow" />
                </button>
              </div>
            </article>
            <div className="video-grid">
              {projects.slice(1).map((project) => (
                <article className="video-project reveal" key={project.id}>
                  <MediaPreview
                    item={project}
                    onOpen={setMedia}
                    className="video-preview"
                    label={
                      project.duration
                        ? `Watch video · ${project.duration}`
                        : 'Watch video'
                    }
                  />
                  <div className="project-label">
                    <span>{project.number}</span>
                    <p className="eyebrow">{project.category}</p>
                  </div>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.caption}</p>
                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="achievements section-pad"
          id="achievements"
          tabIndex={-1}
          aria-label="Awards and recognition"
        >
          <div className="container">
            <div className="reveal">
              <SectionHeading
                number="04"
                label="Awards & recognition"
                title={
                  <>
                    Small steps. <em>Meaningful milestones.</em>
                  </>
                }
                description="Recognition for academic effort, and an opportunity to share ideas beyond the classroom."
              />
            </div>
            <div className="awards-grid">
              {awards.map((award) => (
                <article className="award-card reveal" key={award.year}>
                  <div className="award-top">
                    <Icon name="star" />
                    <span>AY {award.year}</span>
                  </div>
                  <h3>Dean’s Lister</h3>
                  <p className="award-level">{award.title}</p>
                  <p className="award-school">{profile.school}</p>
                  {award.media ? (
                    <MediaPreview
                      item={award.media}
                      onOpen={setMedia}
                      className="award-preview certificate-preview"
                      label={
                        award.year === '2024–2025'
                          ? 'View recognition'
                          : 'View certificate'
                      }
                    />
                  ) : (
                    <div className="text-award">
                      <span className="award-monogram" aria-hidden="true">
                        r.
                      </span>
                      <p>Academic recognition</p>
                      <span>AY 2023–2024</span>
                    </div>
                  )}
                </article>
              ))}
            </div>
            <article className="presenter-feature reveal">
              <MediaPreview
                item={presenter}
                onOpen={setMedia}
                className="presenter-preview certificate-preview"
                label="View recognition"
              />
              <div>
                <p className="eyebrow">Beyond the classroom · NatMILCon</p>
                <h3>
                  A platform to
                  <br />
                  <em>share ideas.</em>
                </h3>
                <span className="presenter-label">Presenter</span>
                <p className="presenter-title">{presenter.title}</p>
                <p className="event-details">
                  {presenter.date}
                  <br />
                  {presenter.venue}
                </p>
                <button
                  className="text-link"
                  type="button"
                  onClick={() => setMedia(presenter)}
                >
                  View Certificate of Recognition <Icon name="arrow" />
                </button>
              </div>
            </article>
          </div>
        </section>

        <section
          className="assessments section-pad"
          id="assessments"
          tabIndex={-1}
          aria-label="TOPCIT assessments"
        >
          <div className="container">
            <div className="reveal">
              <SectionHeading
                number="05"
                label="TOPCIT assessments"
                title={
                  <>
                    Taking stock of <em>my learning.</em>
                  </>
                }
                description="Assessment results documenting two points in my Information Technology studies."
              />
            </div>
            <div className="assessment-grid">
              {assessments.map((assessment) => (
                <article className="assessment-card reveal" key={assessment.id}>
                  <div>
                    <p className="eyebrow">{assessment.date}</p>
                    <h3>{assessment.title}</h3>
                    <p className="assessment-score">
                      {assessment.score}
                      <span> / 1000</span>
                    </p>
                    <span className="score-label">Assessment score</span>
                    <button
                      className="text-link"
                      type="button"
                      onClick={() => setMedia(assessment)}
                    >
                      View result <Icon name="arrow" />
                    </button>
                  </div>
                  <MediaPreview
                    item={assessment}
                    onOpen={setMedia}
                    className="assessment-preview certificate-preview"
                    label="Enlarge"
                  />
                </article>
              ))}
            </div>
            <p className="assessment-note">
              TOPCIT results are assessments of learning, not professional
              licenses or certifications. Public copies conceal personal and
              verification details.
            </p>
          </div>
        </section>

        <section
          className="seminars section-pad"
          id="seminars"
          tabIndex={-1}
          aria-label="Seminars and learning"
        >
          <div className="container">
            <div className="reveal">
              <SectionHeading
                number="06"
                label="Seminars & learning"
                title={
                  <>
                    More ways to <em>keep growing.</em>
                  </>
                }
                description="Learning experiences that open up conversations about technology and its role in our world."
              />
            </div>
            <div className="seminar-grid">
              {seminars.map((seminar) => (
                <article className="seminar-card reveal" key={seminar.id}>
                  <MediaPreview
                    item={seminar}
                    onOpen={setMedia}
                    className="seminar-preview certificate-preview"
                    label="View certificate"
                  />
                  <div className="seminar-info">
                    <p className="eyebrow">{seminar.date}</p>
                    <h3>{seminar.heading}</h3>
                    <p className="seminar-full-title">“{seminar.title}”</p>
                    <p className="certificate-type">{seminar.type}</p>
                    <dl className="seminar-details">
                      <div>
                        <dt>Organization</dt>
                        <dd>{seminar.organizer}</dd>
                      </div>
                      <div>
                        <dt>Location</dt>
                        <dd>{seminar.venue}</dd>
                      </div>
                    </dl>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="brand" href="#home">
            {profile.brand}
            <span>.</span>
          </a>
          <p>
            © {new Date().getFullYear()} {profile.name}
            <span>Student Portfolio</span>
          </p>
          <a className="back-top" href="#home">
            Back to top <Icon name="arrow" />
          </a>
        </div>
      </footer>
      {media && (
        <MediaViewer key={media.id} item={media} onClose={closeMedia} />
      )}
    </>
  )
}
