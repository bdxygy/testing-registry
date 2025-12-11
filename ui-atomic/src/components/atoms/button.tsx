import { type ParentComponent, type JSX } from 'solid-js'
import { splitProps } from 'solid-js'

export interface ButtonProps {
  children?: JSX.Element
  class?: string
}

export const Button: ParentComponent<ButtonProps> = (props) => {
  const [local, others] = splitProps(props, ['children', 'class'])

  return (
    <div class={local.class} {...others}>
      {local.children}
    </div>
  )
}

export default Button
