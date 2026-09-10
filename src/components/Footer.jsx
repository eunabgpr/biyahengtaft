import encLogo from '../assets/ENC.png'
import instagramIcon from '../assets/instagram.png'
import facebookIcon from '../assets/facebook.png'
import youtubeIcon from '../assets/youtube.png'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-pixels left" />
      <div className="footer-pixels right" />
      <a href="https://church.victorytaft.org/every-nation-campus" target="_blank" rel="noreferrer" aria-label="Every Nation Campus">
        <img className="enc-logo" src={encLogo} alt="Every Nation Campus" />
      </a>
      <div className="enc-subtitle">TAFT</div>
      <p>3rd floor of University Mall, 2507 Taft Avenue,<br className="mobile-break" /> Malate, Manila, Metro Manila</p>
      <div className="socials">
        <a href="https://www.instagram.com/enctaft/" target="_blank" rel="noreferrer" aria-label="Instagram"><img src={instagramIcon} alt="" /></a>
        <a href="https://www.facebook.com/enctaft/" target="_blank" rel="noreferrer" aria-label="Facebook"><img src={facebookIcon} alt="" /></a>
        <a href="https://www.youtube.com/@EveryNationCampusTaft" target="_blank" rel="noreferrer" aria-label="YouTube"><img src={youtubeIcon} alt="" /></a>
      </div>
    </footer>
  )
}
