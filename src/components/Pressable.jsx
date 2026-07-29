import { useState } from 'react';

/**
 * Merges hover and press styles over a base style, mirroring the design doc's
 * `style-hover` / `style-active` attributes. Every tappable element gets press
 * feedback, so this wrapper is the only place that logic lives.
 */
export default function Pressable({
  as: Tag = 'div',
  style,
  hoverStyle,
  activeStyle,
  children,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState(false);

  return (
    <Tag
      style={{
        ...style,
        ...(hover ? hoverStyle : null),
        ...(active ? activeStyle : null),
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => {
        setHover(false);
        setActive(false);
      }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      onTouchStart={() => setActive(true)}
      onTouchEnd={() => setActive(false)}
      onTouchCancel={() => setActive(false)}
      {...rest}
    >
      {children}
    </Tag>
  );
}
