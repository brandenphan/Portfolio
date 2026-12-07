import { useEffect, useRef } from 'react'

function WorkModal({ project, number, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    dialogRef.current.showModal()
  }, [])

  const close = () => dialogRef.current.close()

  return (
    <dialog
      className="modal"
      ref={dialogRef}
      aria-labelledby="modal-title"
      onClose={onClose}
      onMouseDown={(event) => {
        // The panel fills the dialog, so the dialog itself is only the target on the backdrop.
        if (event.target === event.currentTarget) close()
      }}
    >
      <button className="modal__close" type="button" aria-label="Close" onClick={close}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
      <div className="modal__panel">
        <div className={`modal__band project__image--${project.tint}`}>
          <span className="modal__number" aria-hidden="true">
            {number}
          </span>
        </div>
        <div className="modal__body">
          <h2 className="modal__title" id="modal-title">
            {project.title}
          </h2>
          <p className="modal__meta">
            {project.year}
            {project.location && (
              <>
                {" "}
                <span aria-hidden="true">/</span> {project.location}
              </>
            )}
          </p>
          <p className="modal__summary">{project.summary}</p>
          <h3 className="modal__heading">Highlights</h3>
          <ul className="modal__highlights">
            {project.highlights.map((highlight, index) => (
              <li key={index}>{highlight}</li>
            ))}
          </ul>
          {project.href && (
            <a className="button modal__link" href={project.href}>
              View more
            </a>
          )}
        </div>
      </div>
    </dialog>
  )
}

export default WorkModal
