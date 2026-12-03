// Same Google Maps embed as admontra.com's Contact page (16:9 iframe, standard Google map
// style, labels, logo, zoom controls and "Open in Maps" button), but with no address/query:
// it opens on a general street-level view of central India with no marker, pin, label or popup.
// No geolocation is requested. Loaded eagerly, over a neutral map-coloured backdrop, so the
// area never shows as an empty or blue box while the map loads.
const SRC = 'https://www.google.com/maps?ll=21.1458,79.0882&z=14&output=embed'

export default function ContactMap({ className = '' }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="relative" style={{ paddingBottom: '56.25%', height: 0, background: '#e5e3df' }}>
        <iframe
          title="Map"
          src={SRC}
          style={{ border: 0, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
          allowFullScreen
          loading="eager"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  )
}
