export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const mainNav: NavItem[] = [
  {
    label: 'Platform',
    href: '/autonomy',
    children: [
      { label: 'Overview', href: '/autonomy' },
      // Architecture, the named concepts that organize the platform
      { label: 'AI·IO·ML, Operating Model', href: '/ai-io-ml' },
      { label: 'The World Model', href: '/platform/world-model' },
      { label: 'Intersections', href: '/platform/intersections' },
      { label: 'Context Engine', href: '/platform/context-engine' },
      { label: 'Risk Engine', href: '/platform/risk-engine' },
      { label: 'The Assistant', href: '/platform/assistant' },
      { label: 'Decision Stream', href: '/#decision-stream' },
      // Techniques, how the architecture is implemented
      { label: 'Decision Intelligence', href: '/autonomy/decision-intelligence' },
      { label: 'AI Agents', href: '/autonomy/ai-agents' },
      { label: 'Stochastic Planning', href: '/autonomy/stochastic' },
      { label: 'Conformal Prediction', href: '/autonomy/conformal-prediction' },
      { label: 'Causal AI', href: '/autonomy/causal-ai' },
      { label: 'Simulation', href: '/autonomy/simulation' },
    ],
  },
  {
    label: 'Decision Domains',
    href: '/domains',
    children: [
      { label: 'All Domains', href: '/domains' },
      { label: 'Portfolio & Lifecycle', href: '/domains/portfolio' },
      { label: 'Demand Shaping', href: '/domains/demand-shaping' },
      { label: 'Supply Planning', href: '/autonomy/planning' },
      { label: 'Production Scheduling', href: '/domains/production' },
      { label: 'Transport', href: '/domains/transport' },
      { label: 'Warehouse', href: '/domains/warehouse' },
    ],
  },
  {
    label: 'By Industry',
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
      { label: 'How Agents Learn (whitepaper)', href: '/papers/how-agents-learn' },
      { label: 'Decision Architecture', href: '/autonomy/decision-architecture' },
      { label: 'Agent Negotiation', href: '/autonomy/agent-negotiation' },
      { label: 'Digital Twin', href: '/autonomy/digital-twin' },
      { label: 'Operating Knowledge', href: '/autonomy/experiential-knowledge' },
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
    { label: 'AI·IO·ML, Operating Model', href: '/ai-io-ml' },
    { label: 'The World Model', href: '/platform/world-model' },
    { label: 'Intersections', href: '/platform/intersections' },
    { label: 'Context Engine', href: '/platform/context-engine' },
    { label: 'Risk Engine', href: '/platform/risk-engine' },
    { label: 'The Assistant', href: '/platform/assistant' },
    { label: 'Decision Stream', href: '/#decision-stream' },
    { label: 'Decision Intelligence', href: '/autonomy/decision-intelligence' },
    { label: 'AI Agents', href: '/autonomy/ai-agents' },
    { label: 'Stochastic Planning', href: '/autonomy/stochastic' },
    { label: 'Conformal Prediction', href: '/autonomy/conformal-prediction' },
    { label: 'Causal AI', href: '/autonomy/causal-ai' },
    { label: 'Simulation', href: '/autonomy/simulation' },
  ],
  domains: [
    { label: 'All Decision Domains', href: '/domains' },
    { label: 'Portfolio & Lifecycle', href: '/domains/portfolio' },
    { label: 'Demand Shaping', href: '/domains/demand-shaping' },
    { label: 'Supply Planning', href: '/autonomy/planning' },
    { label: 'Production Scheduling', href: '/domains/production' },
    { label: 'Transport', href: '/domains/transport' },
    { label: 'Warehouse', href: '/domains/warehouse' },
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
    { label: 'Operating Knowledge', href: '/autonomy/experiential-knowledge' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],
  company: [
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Login', href: 'https://app.azirella.com' },
  ],
};
