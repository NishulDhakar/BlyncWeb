export interface NavItem {
  label: string;
  href: string;
}

export const navbarConfig = {
  logo: {
    src: '/og-logo.png',
    width: 70,
    height: 70,
  },
  // Keep this short: three destinations a visitor actually needs.
  navItems: [
    { label: 'Games', href: '/dashboard/games' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Leaderboard', href: '/leaderboard' },
  ] as NavItem[],
};
