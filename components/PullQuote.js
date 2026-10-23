const PullQuote = ({ author, year, children }) => (
  <figure className="not-prose relative my-12 rounded-2xl border border-primary-500/30 bg-primary-50 px-8 pt-10 pb-8 dark:bg-gray-800/60 sm:px-12">
    <span
      aria-hidden="true"
      className="absolute left-6 top-0 -translate-y-1/3 select-none font-serif text-8xl leading-none text-primary-500 sm:left-10"
    >
      &ldquo;
    </span>
    <blockquote className="pull-quote text-xl font-semibold leading-relaxed text-gray-900 dark:text-gray-100 sm:text-2xl">
      {children}
    </blockquote>
    {author && (
      <figcaption className="mt-6 flex items-center gap-3 text-sm font-medium uppercase tracking-wider text-primary-600 dark:text-primary-400">
        <span aria-hidden="true" className="h-px w-8 bg-primary-500" />
        {author}
        {year && <span className="text-gray-500 dark:text-gray-400">{year}</span>}
      </figcaption>
    )}
  </figure>
)

export default PullQuote
