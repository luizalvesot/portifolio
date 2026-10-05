export function Tags({ tags, className = '' }: { tags: string[]; className?: string }) {
  return (
    <ul aria-label="Tecnologias" className={`m-0 flex list-none flex-wrap gap-2 p-0 ${className}`}>
      {tags.map((tag) => (
        <li key={tag} className="tag">
          {tag}
        </li>
      ))}
    </ul>
  )
}
