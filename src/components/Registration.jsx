import qrCode from '../assets/qr-code.png'
import registerButton from '../assets/register-button.png'

export default function Registration() {
  return (
    <section className="registration" id="events">
      <div className="pixel-decor pixel-a" />
      <div className="pixel-decor pixel-b" />
      <div className="pixel-decor pixel-c" />
      <div className="pixel-decor pixel-d" />
      <div className="section-inner registration-inner">
        <h1>Scan QR Code to Join!</h1>

        <div className="qr-cluster">
          <span className="ray ray-1" />
          <span className="ray ray-2" />
          <span className="ray ray-3" />
          <span className="ray ray-4" />
          <span className="ray ray-5" />
          <span className="ray ray-6" />
          <img className="qr-code" src={qrCode} alt="QR code to join the event" />
        </div>

        <a className="register-button primary" href="https://luma.com/q5mg8znj" target="_blank" rel="noreferrer" aria-label="Register">
          <img src={registerButton} alt="Register" />
        </a>
      </div>
    </section>
  )
}
