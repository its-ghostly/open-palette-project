import type { ReactNode } from 'react'
import { forms, type FormKey } from '../config/forms'
import styles from './CtaButton.module.css'

type BaseProps = {
  children: ReactNode
  className?: string
  wide?: boolean
  variant?: 'yellow' | 'maroon'
}

type LinkProps = BaseProps & {
  href: string
  formKey?: never
  onClick?: never
}

type FormProps = BaseProps & {
  formKey: FormKey
  href?: never
  onClick?: never
}

type ButtonProps = BaseProps & {
  onClick?: () => void
  href?: never
  formKey?: never
  type?: 'button' | 'submit'
}

type CtaButtonProps = LinkProps | FormProps | ButtonProps

function classNames(props: BaseProps) {
  return [
    styles.button,
    props.wide ? styles.wide : '',
    props.variant === 'maroon' ? styles.maroon : '',
    props.className ?? '',
  ]
    .filter(Boolean)
    .join(' ')
}

export function CtaButton(props: CtaButtonProps) {
  const openForm = (key: FormKey) => {
    const url = forms[key]
    if (!url) {
      window.alert(
        'This form link is coming soon. Email open.paletteproject@gmail.com and we will send it to you!',
      )
      return
    }
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  if ('formKey' in props && props.formKey) {
    return (
      <button
        type="button"
        className={classNames(props)}
        onClick={() => openForm(props.formKey)}
      >
        {props.children}
      </button>
    )
  }

  if ('href' in props && props.href) {
    const openInNewTab =
      props.href.startsWith('http') || /\.pdf(?:$|[?#])/i.test(props.href)

    return (
      <a
        className={classNames(props)}
        href={props.href}
        target={openInNewTab ? '_blank' : undefined}
        rel={openInNewTab ? 'noopener noreferrer' : undefined}
      >
        {props.children}
      </a>
    )
  }

  const { type = 'button', onClick, children } = props as ButtonProps
  return (
    <button type={type} className={classNames(props)} onClick={onClick}>
      {children}
    </button>
  )
}
