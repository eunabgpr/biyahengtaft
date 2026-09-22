import { useEffect, useRef, useState } from 'react'
import mapIcon from '../assets/mapicon.png'
import mapImage from '../assets/map.jpg'

export default function MapModal() {
  const [isOpen, setIsOpen] = useState(false)
  const triggerRef = useRef(null)
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        closeModal()
        return
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll('button, a[href]')
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  function closeModal() {
    setIsOpen(false)
    triggerRef.current?.focus()
  }

  function handleOverlayMouseDown(event) {
    if (event.target === event.currentTarget) {
      closeModal()
    }
  }

  return (
    <>
      <button
        type="button"
        className="event-action"
        ref={triggerRef}
        onClick={() => setIsOpen(true)}
      >
        <img src={mapIcon} alt="" aria-hidden="true" />
        TRANSIT MAP
      </button>

      {isOpen && (
        <div className="connect-modal-overlay" onMouseDown={handleOverlayMouseDown}>
          <div
            className="connect-modal map-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="map-modal-title"
            ref={dialogRef}
          >
            <span className="connect-modal-corner connect-modal-corner-tl" aria-hidden="true" />
            <span className="connect-modal-corner connect-modal-corner-tr" aria-hidden="true" />
            <span className="connect-modal-corner connect-modal-corner-bl" aria-hidden="true" />
            <span className="connect-modal-corner connect-modal-corner-br" aria-hidden="true" />

            <button
              type="button"
              className="connect-modal-close"
              onClick={closeModal}
              ref={closeButtonRef}
              aria-label="Close transit map dialog"
            >
              ✕
            </button>

            <h3 id="map-modal-title" className="connect-modal-title">
              TRANSIT MAP
            </h3>
            <p className="connect-modal-subtitle">LRT 1 - Biyaheng Taft - SM Manila</p>

            <div className="map-modal-frame">
              <img className="map-modal-image" src={mapImage} alt="LRT 1 Biyaheng Taft transit map from Vito Cruz to SM Manila Cinema 4" />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
