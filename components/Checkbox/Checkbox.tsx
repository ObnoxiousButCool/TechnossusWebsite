'use client';

import React from 'react';

const red = '#ED2939';

export interface CheckboxProps {
  /** Controlled checked state */
  checked?: boolean;
  /** Default value for uncontrolled usage */
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  /** Accessible label (passed to aria-label if no visible label) */
  label?: string;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function Checkbox({
  checked,
  defaultChecked = false,
  onChange,
  label,
  disabled = false,
  className,
  style,
}: CheckboxProps) {
  const [internalChecked, setInternalChecked] = React.useState(defaultChecked);
  const isControlled = checked !== undefined;
  const isChecked    = isControlled ? checked : internalChecked;

  const handleClick = () => {
    if (disabled) return;
    const next = !isChecked;
    if (!isControlled) setInternalChecked(next);
    onChange?.(next);
  };

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={isChecked}
      aria-label={label}
      onClick={handleClick}
      disabled={disabled}
      data-node-id={isChecked ? '2398:3001' : '2398:3000'}
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 24,
        height: 24,
        padding: 0,
        background: 'none',
        border: 'none',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.4 : 1,
        flexShrink: 0,
        ...style,
      }}
    >
      <span
        aria-hidden
        style={{
          width: 24,
          height: 24,
          border: `1.5px solid ${red}`,
          backgroundColor: isChecked ? red : '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxSizing: 'border-box',
          transition: 'background-color 0.15s ease',
          pointerEvents: 'none',
        }}
      >
        {isChecked && (
          <span
            style={{
              width: 6,
              height: 12,
              borderRight: '2px solid #fff',
              borderBottom: '2px solid #fff',
              transform: 'rotate(45deg) translate(-1px, -1px)',
              boxSizing: 'border-box',
            }}
          />
        )}
      </span>
    </button>
  );
}

export default Checkbox;
