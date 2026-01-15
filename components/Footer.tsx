export default function Footer() {
  const leftLinks = [
    { label: 'Contact', href: '/contact' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/lavavc/' },
    { label: 'Twitter', href: 'https://x.com/lavavc_' },
  ];

  const rightLinks = [
    { label: 'Writing', href: 'https://writing.lavavc.io' },
    { label: 'Github', href: 'https://github.com/lavavc' },
    { label: 'Dune', href: 'https://dune.com/lavavc_team_2642' },
  ];

  return (
    <footer className="w-full bg-red-600 text-black">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-8 md:py-12">
          {/* Left Column */}
          <div className="flex flex-col md:flex-row md:space-x-8 space-y-4 md:space-y-0 mb-6 md:mb-0">
            {leftLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="relative pb-1.5 text-base font-medium transition-colors hover:text-gray-800 md:after:absolute md:after:bottom-0 md:after:left-0 md:after:h-0.5 md:after:w-0 md:after:bg-black md:after:transition-all md:after:duration-300 md:hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Column */}
          <div className="flex flex-col md:flex-row md:space-x-8 space-y-4 md:space-y-0">
            {rightLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="relative pb-1.5 text-base font-medium transition-colors hover:text-gray-800 md:after:absolute md:after:bottom-0 md:after:left-0 md:after:h-0.5 md:after:w-0 md:after:bg-black md:after:transition-all md:after:duration-300 md:hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
