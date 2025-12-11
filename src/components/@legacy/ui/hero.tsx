import { type ParentComponent, type JSX } from 'solid-js'
import { splitProps } from 'solid-js'

export interface HeroProps {
  children?: JSX.Element
  class?: string
}

export const Hero: ParentComponent<HeroProps> = (props) => {
  const [local, others] = splitProps(props, ['children', 'class'])

  return (
    <div class={local.class} {...others}>
      {local.children}
    </div>
  )
}

export default Hero
