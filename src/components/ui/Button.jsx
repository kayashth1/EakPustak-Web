import { Link } from 'react-router-dom'
const styles = {
  primary: 'bg-lime text-ink hover:brightness-95',
  dark: 'bg-forest text-white hover:bg-teal',
  light: 'bg-white text-forest hover:bg-mist',
}
export default function Button({ to, variant = 'primary', className = '', ...props }) {
  const cls = `inline-flex justify-center rounded-full px-7 py-3 font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${styles[variant]} ${className}`
  return to ? <Link to={to} className={cls} {...props} /> : <button className={cls} {...props} />
}
