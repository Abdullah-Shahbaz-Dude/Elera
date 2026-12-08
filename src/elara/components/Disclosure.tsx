import { ReactNode, useState } from 'react';

interface Props {
  summary: ReactNode;
  children: ReactNode;
  className?: string;
  btnClassName?: string;
}

/** Smooth open/close disclosure — animates height via grid-template-rows. */
const Disclosure = ({ summary, children, className, btnClassName }: Props) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={className}>
      <button
        type="button"
        className={btnClassName}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {summary}
      </button>
      <div className={open ? 'disclosure-panel open' : 'disclosure-panel'}>
        <div className="disclosure-inner">{children}</div>
      </div>
    </div>
  );
};

export default Disclosure;
