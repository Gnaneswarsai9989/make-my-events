const ITEMS = ['Weddings', 'Surprise Events', 'Pooja Decors', 'Plate Decorations', 'Saree Functions', 'Flower Jewellery', 'Ceremonies', 'Anniversaries', 'Birthdays']

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">
        {row.map((t, i) => (
          <span key={i}>{t}<i>✦</i></span>
        ))}
      </div>
    </div>
  )
}
