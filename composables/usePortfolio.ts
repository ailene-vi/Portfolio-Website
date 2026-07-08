export const usePortfolio = () => {
  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' }
  ]

  const heroContent = {
    eyebrow: 'Virtual Assistant • IT Student',
    title: 'Helping Busy Business Owners Stay Organized, Efficient, and Stress-Free.',
    intro: "Hi, I'm Ailene D. Villa — Virtual Assistant | Administrative Support | Creative Assistant | IT Student",
    summary:
      'Detail-oriented Virtual Assistant with experience in customer service, administrative support, and digital support. I help entrepreneurs save time through organized systems, responsive communication, and dependable remote assistance.',
    primaryCta: 'Hire Me',
    secondaryCta: 'View Services'
  }

  const heroHighlights = [
    { label: 'Administrative Support', icon: '✓' },
    { label: 'Canva', icon: '✓' },
    { label: 'WordPress', icon: '✓' },
    { label: 'Data Entry', icon: '✓' },
    { label: 'Customer Support', icon: '✓' },
    { label: 'ChatGPT', icon: '✓' }
  ]

  const contactDetails = [
    { label: 'Email', value: 'ailenevilla.va@gmail.com', href: 'mailto:ailenevilla.va@gmail.com' },
    { label: 'Phone', value: '+63 970 089 5707', href: 'tel:+639700895707' },
    { label: 'Location', value: 'Philippines • Remote Worldwide', href: '#' },
    { label: 'LinkedIn', value: 'linkedin.com/in/ailene-villa', href: 'https://linkedin.com/in/ailene-villa' },
    { label: 'Portfolio', value: 'ailenedvilla.com', href: 'https://example.com' }
  ]

  const stats = [
    { value: '3+', label: 'Years Experience' },
    { value: '40+', label: 'Projects Completed' },
    { value: '3', label: 'Certifications' },
    { value: '24/7', label: 'Availability' }
  ]

  const services = [
    {
      title: 'Administrative Support',
      description: 'Streamlined operations, polished documentation, and dependable task follow-through.',
      icon: '🗂️',
      skills: ['Inbox management', 'Meeting prep', 'File organization']
    },
    {
      title: 'Customer Service',
      description: 'Warm, professional communication that reflects your brand and strengthens client trust.',
      icon: '💬',
      skills: ['Live chat', 'Email support', 'Client follow-up']
    },
    {
      title: 'Email & Calendar Management',
      description: 'Stay on top of every appointment, deadline, and important message without the overwhelm.',
      icon: '📅',
      skills: ['Inbox triage', 'Scheduling', 'Reminder systems']
    },
    {
      title: 'Data Entry',
      description: 'Accurate, organized, and efficient data handling for your daily operations.',
      icon: '⌨️',
      skills: ['Spreadsheet cleanup', 'CRM updates', 'Database support']
    },
    {
      title: 'Canva Design',
      description: 'Clean, modern visual assets for presentations, digital content, and social materials.',
      icon: '🎨',
      skills: ['Social posts', 'Flyers', 'Presentation design']
    },
    {
      title: 'WordPress',
      description: 'Support for website updates, page edits, and on-brand publishing tasks.',
      icon: '🖥️',
      skills: ['Page edits', 'Plugin basics', 'Content publishing']
    },
    {
      title: 'HTML/CSS',
      description: 'Lightweight front-end support for polished, responsive web experiences.',
      icon: '🧩',
      skills: ['Landing pages', 'UI polish', 'Email templates']
    },
    {
      title: 'AI Productivity',
      description: 'Smart automation and workflow support to save hours every week.',
      icon: '🤖',
      skills: ['Prompt workflows', 'Automation ideas', 'Content drafting']
    }
  ]

  const skills = [
    { category: 'Administrative', items: ['Calendar Management', 'Travel Planning', 'Document Preparation', 'Inbox Organization'] },
    { category: 'Design', items: ['Canva', 'Presentations', 'Brand Consistency', 'Visual Editing'] },
    { category: 'Communication', items: ['Client Support', 'Professional Email', 'Virtual Meeting Support', 'Follow-Up Systems'] },
    { category: 'Development', items: ['HTML', 'CSS', 'WordPress Basics', 'Responsive Content'] },
    { category: 'AI', items: ['ChatGPT', 'Workflow Automation', 'Content Drafting', 'Productivity Systems'] }
  ]

  const experiences = [
    {
      role: 'Customer Service Representative',
      company: 'Remote Support Team',
      duration: '2023 — Present',
      responsibilities: ['Handled client communication with professionalism and care.', 'Maintained organized task tracking and follow-up systems.', 'Supported smooth day-to-day operations through strong coordination.']
    },
    {
      role: 'Cashier & Server',
      company: 'Local Hospitality Business',
      duration: '2021 — 2023',
      responsibilities: ['Delivered excellent customer service in fast-paced environments.', 'Balanced accuracy, multitasking, and calm communication under pressure.', 'Built trust through attention to detail and consistency.']
    },
    {
      role: 'Barangay Health Center Support',
      company: 'Community Service Office',
      duration: '2020 — 2021',
      responsibilities: ['Provided administrative assistance and organized records with care.', 'Coordinated scheduling and public-facing communications.', 'Contributed to a reliable and welcoming service experience.']
    }
  ]

  const certifications = [
    'Virtual Assistance Fundamentals',
    'Customer Service Excellence',
    'Canva Design Essentials',
    'Google Workspace Basics',
    'WordPress Content Management',
    'AI Productivity Tools'
  ]

  const tools = ['Canva', 'Figma', 'WordPress', 'ChatGPT', 'Google Workspace', 'Notion', 'Trello', 'Slack', 'Zoom', 'CapCut', 'HTML', 'CSS', 'Microsoft 365']

  const remoteWorkFeatures = [
    { title: 'Fiber Internet', description: 'Reliable connection for uninterrupted calls and fast file sharing.' },
    { title: 'Backup Internet', description: 'Prepared for smooth continuity whenever needed.' },
    { title: 'Laptop', description: 'Modern workstation with secure, efficient performance.' },
    { title: 'Webcam', description: 'Professional video communication for calls and meetings.' },
    { title: 'Headset', description: 'Clear voice quality and focused remote collaboration.' },
    { title: 'UPS', description: 'Power protection for steady work during interruptions.' },
    { title: 'Flexible Timezone', description: 'Adaptable availability for global clients and partners.' }
  ]

  return {
    navLinks,
    heroContent,
    heroHighlights,
    contactDetails,
    stats,
    services,
    skills,
    experiences,
    certifications,
    tools,
    remoteWorkFeatures
  }
}
