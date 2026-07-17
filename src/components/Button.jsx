import { Link } from 'react-router-dom';
import { HiArrowRight, HiDownload } from 'react-icons/hi';

const variants = {
  primary:
    'bg-walrus-red text-white shadow-lg shadow-red-900/15 hover:bg-red-700',
  dark: 'bg-walrus-ink text-white hover:bg-walrus-charcoal',
  light:
    'border border-walrus-ink/10 bg-white text-walrus-ink hover:border-walrus-red hover:text-walrus-red',
};

export default function Button({
  to,
  href,
  children,
  variant = 'primary',
  icon = 'arrow',
  className = '',
  ...props
}) {
  const classes = `focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold transition ${variants[variant]} ${className}`;
  const Icon = icon === 'download' ? HiDownload : HiArrowRight;
  const content = (
    <>
      <span>{children}</span>
      {icon !== 'none' && <Icon className="h-5 w-5" aria-hidden="true" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}
