import { useEffect, useRef, useState } from 'react'
import connectMeIcon from '../assets/ConnectMe.png'
import connectMeQr from '../assets/connectmeQR.png'

const CONNECT_ME_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdIHLOAz47MX2-84gBwpWm5RDmRhEh_K9pUCgVBzAcJ_YLgCg/viewform'

export default function ConnectModal() {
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
        <img src={connectMeIcon} alt="" aria-hidden="true" />
        CONNECT ME
      </button>

      {isOpen && (
        <div className="connect-modal-overlay" onMouseDown={handleOverlayMouseDown}>
          <div
            className="connect-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="connect-modal-title"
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
              aria-label="Close connect me dialog"
            >
              ✕
            </button>

            <h3 id="connect-modal-title" className="connect-modal-title">
              CONNECT ME
            </h3>
            <p className="connect-modal-subtitle">Scan to get connected</p>

            <div className="connect-modal-qr-frame">
              <img
                className="connect-modal-qr"
                src={connectMeQr}
                alt="QR code to connect with Biyaheng Taft"
              />
            </div>

            <a
              className="connect-modal-open-link"
              href={CONNECT_ME_URL}
              target="_blank"
              rel="noreferrer"
            >
              CONNECT ME
            </a>
          </div>
        </div>
      )}
    </>
  )
}
