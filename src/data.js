export const services = [
  { id: 'network', href: '/solutions/network-security', name: 'Network Security', icon: 'shield', detail: 'Next generation firewalls, designed, deployed and supported across the Gulf.', vendors: [['forcepoint.svg', 'Forcepoint'], ['checkpoint.svg', 'Check Point'], ['fortinet.svg', 'Fortinet'], ['f5.png', 'F5']] },
  { id: 'application', href: '/solutions/application-security', name: 'Application Security', icon: 'layers', detail: 'Web application firewalls, bot defence and managed cloud protection.', vendors: [['f5.png', 'F5'], ['silverline.png', 'F5 Silverline']] },
  { id: 'web', href: '/solutions/web-security', name: 'Web Security', icon: 'globe', detail: 'Secure web gateways that block inbound threats and apply your internet policy.', vendors: [['bluecoat.png', 'Blue Coat'], ['forcepoint.svg', 'Forcepoint']] },
  { id: 'cloud', href: '/solutions#cloud', name: 'Cloud Security', icon: 'cloud', detail: 'Secure cloud solutions that protect data and applications, for safe access and compliance.' },
  { id: 'digital', href: '/solutions/digital-security', name: 'Digital Security Services', icon: 'bars', detail: 'SOC, MDR and SIEM as a service, penetration testing and configuration audits.' },
  { id: 'professional', href: '/solutions#professional', name: 'Professional Services', icon: 'code', detail: 'Expert IT consulting and solutions tailored to your business.' },
];
// Figures as shown on ksoftme.com. Confirm with K-Soft before reuse.
export const figures = [
  ['19+', 'Years & Counting'],
  ['80+', 'Projects Completed'],
  ['40+', 'Client Customers'],
];
import { groups, solutions } from './solutions.js';

const link = (s) => ({ label: s.name, href: `/solutions/${s.slug}` });
// Menu columns as on the current site. The digital security overview is reached from each of its pages.
export const solutionMenu = [
  { group: groups[0], links: solutions.filter((s) => s.group === groups[0]).map(link) },
  { group: groups[1], links: solutions.filter((s) => s.group === groups[1]).map(link) },
  { group: groups[2], links: solutions.filter((s) => s.group === groups[2] && s.slug !== 'digital-security').map(link) },
  { group: groups[3], links: solutions.filter((s) => s.group === groups[3]).map(link) },
];

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Our Company', href: '/our-company' },
  { label: 'Our Team', href: '/our-team' },
  { label: 'Solutions', href: '/solutions', menu: solutionMenu },
  { label: 'Partners', href: '/partners' },
  { label: 'Contact Us', href: '/contact-us' },
];
export const email = 'info@ksoft.bh';
export const reasons = [
  ['Experience', "Two decades of our own, backed by the parent group's 130 years."],
  ['Full range', 'Solutions across security, software and professional services.'],
  ['Customer first', "Work shaped around each customer's needs."],
  ['Innovation', 'A steady focus on new and better technology.'],
];
