import { ArrowUpIcon, ArrowUpRightIcon } from '@phosphor-icons/react'

export default function Footer() {
  return (
    <footer className="wrap flex flex-col items-start justify-between gap-4.5 border-t border-line pt-8 pb-8 text-[10px] tracking-[.08em] text-mute tab:flex-row tab:items-center">
      <span>&copy; {new Date().getFullYear()} ART70X / CREATE, IMPROVE, REPEAT</span>
      <div className="flex gap-4.5">
        <a
          href="https://github.com/art70x"
          target="_blank"
          rel="noreferrer"
          className="transition-colors duration-150 ease-out hover:text-white"
        >
          GITHUB <ArrowUpRightIcon size="1.15em" aria-hidden className="inline align-[-.12em]" />
        </a>
        <a href="#home" className="transition-colors duration-150 ease-out hover:text-white">
          BACK TO TOP <ArrowUpIcon size="1.15em" aria-hidden className="inline align-[-.12em]" />
        </a>
      </div>
    </footer>
  )
}
