import { type ParentComponent, type JSX } from 'solid-js'
import { splitProps } from 'solid-js'

export interface HeaderProps {
  children?: JSX.Element
  class?: string
}

export const Header: ParentComponent<HeaderProps> = (props) => {
  const [local, others] = splitProps(props, ['children', 'class'])

  return (
    <div class={local.class} {...others}>
      {local.children}
    </div>
  )
}

export default Header
