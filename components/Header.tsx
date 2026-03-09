'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="backdrop-blur-2xl bg-white/80 border-b border-black/5 shadow-[0_15px_40px_rgba(0,0,0,0.22)]">
        <div className="max-w-7xl mx-auto px-6">

          {/* ================= TOP BAR ================= */}
          <div className="grid grid-cols-3 items-center py-4">
            <div className="flex items-center gap-8 text-[15px] font-semibold text-black/80 tracking-normal">
              <div className="flex items-center gap-2">
                <MailIcon />
                <span>info@jninfotechs.com</span>
              </div>
              <div className="flex items-center gap-2">
                <PhoneIcon />
                <span>+91 666 888 0000</span>
              </div>
            </div>

            <div className="text-center text-2xl font-bold text-black tracking-tight">
              <Link href="/">JN INFOTECHS</Link>
            </div>

            <div className="flex justify-end gap-4">
              <SocialIcon><TwitterIcon /></SocialIcon>
              <SocialIcon><FacebookIcon /></SocialIcon>
              <SocialIcon><LinkedInIcon /></SocialIcon>
            </div>
          </div>

          <div className="h-px bg-black/10" />

          {/* ================= NAV ================= */}
          <div className="flex items-center justify-between py-3">
            <nav className="flex items-center gap-8">

              <NavLink href="/" label="Home" />

              <DropdownWrapper
                label="What We Do"
                href="/services"
                menuKey="services"
                openMenu={openMenu}
                setOpenMenu={setOpenMenu}
              >
                <DropdownItem text="University Admission" href="/services/university-admission" />
                <DropdownItem text="We Refer Guide" href="/services/refer-guide" />
                <DropdownItem text="Topic Selection" href="/services/topic-selection" />
                <DropdownItem text="PhD Consultancy" href="/services/phd-consultancy" />
                <DropdownItem text="PhD Assistance" href="/services/phd-assistance" />
                <DropdownItem text="PhD Help" href="/services/phd-help" />
              </DropdownWrapper>

              <DropdownWrapper
                label="Publications"
                href="/publications"
                menuKey="publications"
                openMenu={openMenu}
                setOpenMenu={setOpenMenu}
              >
                <DropdownItem text="Journal Paper Publication" href="/publications/journal-paper" />
                <DropdownItem text="SCI Journal Publication" href="/publications/sci-journal" />
                <DropdownItem text="Scopus Paper Publication" href="/publications/scopus-paper" />
                <DropdownItem text="Annexure Publication" href="/publications/annexure" />
                <DropdownItem text="UGC Care List" href="/publications/ugc-care" />
                <DropdownItem text="Web of Science" href="/publications/web-of-science" />
              </DropdownWrapper>

              <MegaDropdownWrapper
                label="PhD Assistance"
                href="/phd-assistance"
                menuKey="phd"
                openMenu={openMenu}
                setOpenMenu={setOpenMenu}
              />

              <NavLink href="/contact" label="Contact" />
            </nav>

            <Link
              href="/contact"
              className="px-6 py-2.5 rounded-full bg-black text-white text-sm font-medium shadow-md hover:shadow-lg hover:bg-[#2892D7] transition duration-300"
            >
              Get Instant Research Guidance
            </Link>
          </div>

        </div>
      </div>
    </header>
  );
}

/* ================= DROPDOWN WRAPPER ================= */

function DropdownWrapper({ label, href, children, menuKey, openMenu, setOpenMenu }: any) {
  const isOpen = openMenu === menuKey;

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpenMenu(menuKey)}
      onMouseLeave={() => setOpenMenu(null)}
    >
      <Link
        href={href}
        className="relative text-[16px] font-semibold text-black/80 hover:text-black transition duration-300 group "
      >
        {label}
        <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#2892D7] transition-all duration-300 group-hover:w-full" />
      </Link>

      <div
        className={`
          absolute left-0 top-full w-64
          backdrop-blur-xl bg-white/90
          border border-black/5
          shadow-[0_25px_60px_rgba(0,0,0,0.15)]
          rounded-xl
          transition-all duration-200
          ${isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-1 pointer-events-none'}
        `}
      >
        <div className="py-3">{children}</div>
      </div>
    </div>
  );
}

/* ================= MEGA DROPDOWN ================= */

function MegaDropdownWrapper({ label, href, menuKey, openMenu, setOpenMenu }: any) {
  const isOpen = openMenu === menuKey;

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpenMenu(menuKey)}
      onMouseLeave={() => setOpenMenu(null)}
    >
      <Link
        href={href}
        className="relative text-[15px] font-medium text-black/80 hover:text-black transition duration-300 group"
      >
        {label}
        <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#2892D7] transition-all duration-300 group-hover:w-full" />
      </Link>

      <div
        className={`
          absolute left-0 top-full w-[900px]
          backdrop-blur-xl bg-white/90
          border border-black/5
          shadow-[0_30px_80px_rgba(0,0,0,0.2)]
          rounded-2xl
          p-8
          transition-all duration-200
          ${isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-1 pointer-events-none'}
        `}
      >
        <div className="grid grid-cols-3 gap-8">

          <Column title="Writing" items={[
            { label: 'Research Paper Writing', href: '/phd-assistance/writing/research-paper' },
            { label: 'Review Paper Writing', href: '/phd-assistance/writing/review-paper' },
            { label: 'Literature Review Writing', href: '/phd-assistance/writing/literature-review' },
            { label: 'Thesis Writing Service', href: '/phd-assistance/writing/thesis' },
            { label: 'Synopsis Writing Services', href: '/phd-assistance/writing/synopsis' },
            { label: 'PhD Research Methodology', href: '/phd-assistance/writing/methodology' },
            { label: 'Research Proposal Writing', href: '/phd-assistance/writing/proposal' },
          ]} />

          <Column title="Editing" items={[
            { label: 'Thesis Editing', href: '/phd-assistance/editing/thesis' },
            { label: 'Manuscript Paper Editing', href: '/phd-assistance/editing/manuscript' },
            { label: 'Synopsis Editing', href: '/phd-assistance/editing/synopsis' },
            { label: 'Proofreading & Editing', href: '/phd-assistance/editing/proofreading' },
            { label: 'Journal Revision', href: '/phd-assistance/editing/journal-revision' },
          ]} />

          <Column title="Implementation" items={[
            { label: 'Research Implementation', href: '/phd-assistance/implementation/research' },
            { label: 'MATLAB Support', href: '/phd-assistance/implementation/matlab' },
            { label: 'Java Support', href: '/phd-assistance/implementation/java' },
            { label: 'Python Support', href: '/phd-assistance/implementation/python' },
            { label: 'NS2 Support', href: '/phd-assistance/implementation/ns2' },
          ]} />

        </div>
      </div>
    </div>
  );
}

/* ================= COMMON ================= */

function NavLink({ href, label }: any) {
  return (
    <Link
      href={href}
      className="relative text-[15px] font-medium text-black/80 hover:text-black transition duration-300 group"
    >
      {label}
      <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#2892D7] transition-all duration-300 group-hover:w-full" />
    </Link>
  );
}

function DropdownItem({ text, href }: any) {
  return (
    <Link href={href} className="block px-5 py-2 text-[14px] text-black/80 hover:bg-black/5 transition rounded-lg">
      {text}
    </Link>
  );
}

function Column({ title, items }: any) {
  return (
    <div>
      <h4 className="font-semibold mb-3 text-black">{title}</h4>
      <ul className="space-y-2 text-[14px] text-black/70">
        {items.map((item: any) => (
          <li key={item.href}>
            <Link href={item.href} className="hover:text-[#2892D7] transition">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ================= ICONS ================= */

function SocialIcon({ children }: any) {
  return (
    <div className="w-8 h-8 flex items-center justify-center rounded-full bg-black/5 backdrop-blur-md border border-black/10 text-black/70 hover:bg-[#2892D7] hover:text-white transition">
      {children}
    </div>
  );
}

/* ================= ICONS ================= */

function MailIcon() {
  return (
    <svg
      className="w-4 h-4 text-[#2892D7]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <polyline points="3 7 12 13 21 7" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      className="w-4 h-4 text-[#2892D7]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3 5.18" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.28 4.28 0 0 0 1.88-2.37 8.56 8.56 0 0 1-2.72 1.04 4.27 4.27 0 0 0-7.27 3.9A12.1 12.1 0 0 1 3.15 4.9a4.27 4.27 0 0 0 1.32 5.7 4.21 4.21 0 0 1-1.93-.53v.05a4.27 4.27 0 0 0 3.43 4.18 4.3 4.3 0 0 1-1.92.07 4.27 4.27 0 0 0 3.99 2.97A8.57 8.57 0 0 1 2 19.54a12.08 12.08 0 0 0 6.56 1.92c7.88 0 12.19-6.53 12.19-12.19 0-.19 0-.37-.01-.56A8.7 8.7 0 0 0 24 5.5a8.43 8.43 0 0 1-2.54.7z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M22 12a10 10 0 1 0-11.5 9.88v-6.99H8.1V12h2.4V9.8c0-2.37 1.41-3.68 3.57-3.68 1.03 0 2.1.18 2.1.18v2.31h-1.18c-1.16 0-1.52.72-1.52 1.46V12h2.59l-.41 2.89h-2.18v6.99A10 10 0 0 0 22 12z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M4.98 3.5C4.98 4.88 3.86 6 2.48 6S0 4.88 0 3.5 1.12 1 2.48 1s2.5 1.12 2.5 2.5zM.22 8.98h4.52V24H.22zM8.56 8.98h4.34v2.05h.06c.6-1.13 2.07-2.32 4.26-2.32 4.55 0 5.39 2.99 5.39 6.87V24h-4.51v-7.55c0-1.8-.03-4.12-2.51-4.12-2.51 0-2.9 1.96-2.9 3.98V24H8.56z" />
    </svg>
  );
}