const KeyPoint = ({ children }) => (
  <aside className="not-prose my-10 rounded-r-2xl border-l-4 border-primary-500 bg-primary-50 px-8 py-6 dark:bg-gray-800/60">
    <div className="pull-quote text-lg font-semibold leading-relaxed text-gray-900 dark:text-gray-100 sm:text-xl">
      {children}
    </div>
  </aside>
)

export default KeyPoint
