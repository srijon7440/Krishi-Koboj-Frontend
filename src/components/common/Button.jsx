function Button({
  children,
  className = '',
  variant = '',
  type = 'button',
  ...props
}) {
  const classes = [variant ? 'btn' : '', variant ? `btn-${variant}` : '', className]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type={type}
      className={classes}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
