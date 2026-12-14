const phrases = ['No added sugar', 'No sweeteners', 'Just banana', 'Big crunch']

export function Marquee() {
  // The list is rendered twice so the loop is seamless; the copy is read once.
  const run = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {phrases.map((phrase) => (
        <li key={phrase} className="flex items-center font-display text-2xl whitespace-nowrap sm:text-3xl">
          <span className="px-6">{phrase}</span>
          <span aria-hidden="true" className="text-pink">
            ✸
          </span>
        </li>
      ))}
    </ul>
  )

  return (
    <section
      aria-label="What we promise"
      className="overflow-hidden border-y-2 border-ink bg-ink py-4 text-nana"
    >
      <div className="flex w-max animate-marquee">
        {run(false)}
        {run(true)}
        {run(true)}
        {run(true)}
      </div>
    </section>
  )
}
