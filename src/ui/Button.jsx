export function Button({ variant = 'primary', size = 'md', type = 'button', className = '', children, ...props }) {
  const cls = ['btn', `btn-${variant}`, size === 'sm' ? 'btn-sm' : '', size === 'lg' ? 'btn-lg' : '', className]
    .filter(Boolean)
    .join(' ')
  return (
    <button type={type} className={cls} {...props}>
      {children}
    </button>
  )
}
