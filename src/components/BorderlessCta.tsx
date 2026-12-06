import React from 'react';
import { ArrowRight } from 'lucide-react';

interface BorderlessCtaProps {
  label: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  tone?: 'slate' | 'obsidian' | 'crimson' | 'ivory' | 'gold' | 'blue';
  size?: 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

const TONE_MAP: Record<NonNullable<BorderlessCtaProps['tone']>, string> = {
  slate: 'text-[#14181F] hover:text-[#C81922]',
  obsidian: 'text-[#14181F] hover:text-[#C81922]',
  crimson: 'text-[#C81922] hover:text-[#14181F]',
  ivory: 'text-[#FAF8F2] hover:text-[#D3B77C]',
  gold: 'text-[#B87950] hover:text-[#14181F]',
  blue: 'text-[#2862A4] hover:text-[#C81922]',
};

export const BorderlessCta: React.FC<BorderlessCtaProps> = ({
  label,
  onClick,
  href,
  target,
  rel,
  tone = 'obsidian',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
}) => {
  const sizeClass =
    size === 'lg'
      ? '!text-[14px] md:!text-[15px] !tracking-[0.15em] !py-2'
      : '';

  const classes = `borderless-cta group whitespace-nowrap shrink-0 ${TONE_MAP[tone]} ${sizeClass} ${
    disabled ? 'opacity-50 pointer-events-none' : ''
  } ${className}`;

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={classes}>
        <span>{label}</span>
        <ArrowRight
          className="w-4 h-4 md:w-[18px] md:h-[18px] stroke-[2.25] transition-transform duration-200 ease-out group-hover:translate-x-2"
          aria-hidden="true"
        />
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      <span>{label}</span>
      <ArrowRight
        className="w-4 h-4 md:w-[18px] md:h-[18px] stroke-[2.25] transition-transform duration-200 ease-out group-hover:translate-x-2"
        aria-hidden="true"
      />
    </button>
  );
};
