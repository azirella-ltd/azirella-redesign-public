export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const mainNav: NavItem[] = [
  {
    label: 'Product',
    href: '/autonomy',
    children: [
      { label: 'Overview', href: '/autonomy' },
      { label: 'Decision Intelligence', href: '/autonomy/decision-intelligence' },
      { label: 'Planning', href: '/autonomy/planning' },
      { label: 'AI Agents', href: '/autonomy/ai-agents' },
      { label: 'Execution', href: '/autonomy/execution' },
      { label: 'Stochastic Planning', href: '/autonomy/stochastic' },
      { label: 'Conformal Prediction', href: '/autonomy/conformal-prediction' },
      { label: 'Causal AI', href: '/autonomy/causal-ai' },
      { label: 'Simulation', href: '/autonomy/simulation' },
    ],
  },
  {
    label: 'Solutions',
    href: '/solutions',
    children: [
      { label: 'Manufacturer', href: '/solutions/manufacturer' },
      { label: 'Distributor', href: '/solutions/distributor' },
      { label: 'Retailer', href: '/solutions/retailer' },
    ],
  },
  {
    label: 'Learn',
    href: '/learn',
  },
  {
    label: 'Technology',
    href: '/technology',
    children: [
      { label: 'Overview', href: '/technology' },
      { label: 'Integration', href: '/autonomy/integration' },
      { label: 'How Agents Learn', href: '/autonomy/how-agents-learn' },
      { label: 'Decision Architecture', href: '/autonomy/decision-architecture' },
      { label: 'Agent Negotiation', href: '/autonomy/agent-negotiation' },
      { label: 'Digital Twin', href: '/autonomy/digital-twin' },
      { label: 'Experiential Knowledge', href: '/autonomy/experiential-knowledge' },
    ],
  },
  {
    label: 'Blog',
    href: '/blog',
  },
  {
    label: 'About',
    href: '/about',
  },
];

export const footerNav = {
  product: [
    { label: 'Decision Intelligence', href: '/autonomy/decision-intelligence' },
    { label: 'Planning', href: '/autonomy/planning' },
    { label: 'AI Agents', href: '/autonomy/ai-agents' },
    { label: 'Execution', href: '/autonomy/execution' },
    { label: 'Stochastic Planning', href: '/autonomy/stochastic' },
    { label: 'Conformal Prediction', href: '/autonomy/conformal-prediction' },
    { label: 'Causal AI', href: '/autonomy/causal-ai' },
    { label: 'Simulation', href: '/autonomy/simulation' },
  ],
  solutions: [
    { label: 'Manufacturer', href: '/solutions/manufacturer' },
    { label: 'Distributor', href: '/solutions/distributor' },
    { label: 'Retailer', href: '/solutions/retailer' },
  ],
  resources: [
    { label: 'Learn', href: '/learn' },
    { label: 'Technology', href: '/technology' },
    { label: 'Integration', href: '/autonomy/integration' },
    { label: 'How Agents Learn', href: '/autonomy/how-agents-learn' },
    { label: 'Decision Architecture', href: '/autonomy/decision-architecture' },
    { label: 'Agent Negotiation', href: '/autonomy/agent-negotiation' },
    { label: 'Digital Twin', href: '/autonomy/digital-twin' },
    { label: 'Experiential Knowledge', href: '/autonomy/experiential-knowledge' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],
  company: [
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Login', href: 'https://app.azirella.com' },
  ],
};
