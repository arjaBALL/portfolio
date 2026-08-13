import Icon from "./Icons";

const Buttons = ({
  children,
  icon,
  iconPosition = "right",
  variant = "primary",
  type = "button",
  disabled = false,
  onClick,
  href,
  className = "",
}) => {
  const variants = {
    primary:
      "bg-gray-900 text-white shadow-sm hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200",

    secondary:
      "bg-amber-500 text-white shadow-sm hover:bg-amber-600 dark:bg-amber-400 dark:text-gray-950 dark:hover:bg-amber-300",

    outline:
      "border border-gray-300 bg-white/30 text-gray-900 backdrop-blur-md hover:bg-white/60 dark:border-white/20 dark:bg-white/5 dark:text-gray-100 dark:hover:bg-white/10",

    ghost:
      "bg-transparent text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/10",
  };

  const classes = `
    inline-flex items-center justify-center gap-2
    rounded-xl px-5 py-2.5
    text-sm font-medium
    transition-all duration-200
    focus-visible:outline-none
    focus-visible:ring-2
    focus-visible:ring-amber-500
    focus-visible:ring-offset-2
    focus-visible:ring-offset-gray-50
    disabled:cursor-not-allowed
    disabled:opacity-50
    dark:focus-visible:ring-offset-gray-950
    ${variants[variant]}
    ${className}
  `;

  const content = (
    <>
      {icon && iconPosition === "left" && <Icon name={icon} size={16} />}

      {children}

      {icon && iconPosition === "right" && <Icon name={icon} size={16} />}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        aria-disabled={disabled}
        onClick={disabled ? (event) => event.preventDefault() : undefined}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}>
      {content}
    </button>
  );
};

export default Buttons;
