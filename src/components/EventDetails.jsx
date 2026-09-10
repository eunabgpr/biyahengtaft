import dateIcon from '../assets/date.png'
import timeIcon from '../assets/time.png'
import venueIcon from '../assets/venue.png'
import toolsIcon from '../assets/tools.png'
import connectMeIcon from '../assets/ConnectMe.png'

const items = [
  { icon: dateIcon, label: 'DATE', value: '24 Sept 2026' },
  { icon: timeIcon, label: 'TIME', value: '5:00 PM' },
  { icon: venueIcon, label: 'VENUE', value: <>SM City Manila<br />Cinema 4</> },
]

export default function EventDetails() {
  return (
    <section className="event-details" id="history">
      <div className="section-inner">
        <div className="event-card">
          {items.map(({ icon, label, value }) => (
            <article className="event-item" key={label}>
              <img className="event-icon" src={icon} alt="" />
              <div>
                <span>{label}</span>
                <p>{value}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="event-actions" aria-label="Quick links">
          <a className="event-action" href="https://gospel-toolkit-two.vercel.app/home" target="_blank" rel="noreferrer">
            <img src={toolsIcon} alt="" aria-hidden="true" />
            TOOLS
          </a>
          <a className="event-action" href="https://church.victorytaft.org/connect" target="_blank" rel="noreferrer">
            <img src={connectMeIcon} alt="" aria-hidden="true" />
            CONNECT ME
          </a>
        </div>
      </div>
    </section>
  )
}
