// Edit your details here. The pages update by themselves.
export const site = {
  name: 'Vinay Kumar Naguru',
  role: 'IT Infrastructure Consultant Lead',
  city: 'Hyderabad, India',
  // TODO: type your public contact address between the quotes. The Email line appears once it is filled in.
  email: 'naguruvinaykumar17@gmail.com',
  phone: '+91 96188 52899',
  // Leave empty to hide the WhatsApp buttons. Country code first, digits only.
  whatsapp: '919618852899',
  linkedin: 'https://www.linkedin.com/in/vinay-kumar-naguru-04b934140',
};

export const jobs = [
  {
    title: 'IT Infrastructure Consultant Lead', company: 'PCB Apps', from: 'Oct 2026', to: 'Present',
    text: 'Infrastructure operations and technical coordination across Windows, Linux, cloud platforms and security controls.',
  },
  {
    // CHECK: your old page listed these as three overlapping jobs. Coforge bought Encora in 2026,
    // so they are shown here as one continuous job. Correct this if it is wrong.
    title: 'Technical Lead', company: 'Excellarate, then Encora, now part of Coforge', from: 'May 2019', to: '2026',
    text: 'Joined as Lead / Senior System Administrator, became Lead System Administrator in January 2023, then Technical Lead. Ran incident, patching and change work for an enterprise client and coordinated the team delivering it.',
  },
  {
    title: 'Senior System Administrator', company: 'Apps Associates, through nFolks Technologies', from: 'Aug 2018', to: 'Apr 2019',
    text: 'Windows and Linux environments, migrations and compliance work, with exposure to Terraform and Ansible.',
  },
];

export const earlierJobs = [
  { title: 'Senior Systems Administrator', company: 'Vedic Mobitek', from: 'May 2018', to: 'Aug 2018', text: 'Freelance infrastructure setup for Octane Hosting Networks.' },
  { title: 'IT System Engineer', company: 'YASH Technologies', from: 'Oct 2016', to: 'Apr 2018', text: 'Windows Server, Active Directory and DNS. Recognised for implementing IPPlan on CentOS.' },
  { title: 'Senior System Engineer', company: 'Karsun Solutions', from: 'Jun 2016', to: 'Oct 2016', text: 'Level 3 support for a senior executive client, including privileged access.' },
  { title: 'IT Engineer', company: 'GCI Group of Companies, Bengaluru', from: 'Apr 2014', to: 'Jun 2016', text: 'Maintained enterprise Windows and Linux systems and supported upgrades.' },
  { title: 'Technical Head', company: 'CMS Info Systems', from: 'Sep 2011', to: 'Dec 2013', text: 'Started in hands-on support, then coordinated the technical support work. Best Employee, South Region, 2012.' },
];

export const skills = [
  { group: 'My foundation', items: ['Windows Server', 'Linux', 'Active Directory', 'DNS and DHCP', 'Microsoft 365', 'Patching', 'Incident and change management'] },
  { group: 'Cloud platforms', items: ['AWS', 'Microsoft Azure', 'Oracle Cloud', 'Google Cloud'] },
  { group: 'Automation and containers', items: ['Bash', 'Python', 'Ansible', 'Terraform', 'Docker', 'Git', 'Kubernetes (K3s)'] },
];

// Add a verify link to each one when you have it: { ..., url: 'https://...' }
export const certs: { name: string; by: string; url?: string }[] = [
  { name: 'Solutions Architect, Associate and Professional', by: 'AWS' },
  { name: 'DevOps Engineer, Professional', by: 'AWS' },
  { name: 'Red Hat Certified System Administrator', by: 'Red Hat, 2012' },
  { name: 'ITIL V3', by: '2015' },
  { name: 'Cyber Security', by: 'ICTRD, 2026' },
  { name: 'MCP, MCTS and Microsoft Specialist', by: 'Microsoft, 2011 to 2015' },
];

export const services = [
  { name: 'Windows and Linux servers', short: 'Health checks, patching, performance and service recovery.', items: ['Server health and service troubleshooting', 'Patching, with checks afterwards', 'Disk, CPU, memory and performance', 'Log review and runbooks'] },
  { name: 'Identity and access', short: 'Active Directory, Group Policy, permissions and access reviews.', items: ['User, group and sign-in problems', 'Group Policy, DNS and domain-join issues', 'File and folder permissions', 'Privileged access reviews'] },
  { name: 'Cloud operations', short: 'Day-to-day support across AWS, Azure, OCI and Google Cloud.', items: ['Instance connectivity and access', 'Routes, subnets and security rules', 'Permission problems', 'Resource health and backup reviews'] },
  { name: 'Network troubleshooting', short: 'Finding the layer that is really at fault.', items: ['DNS and IP configuration', 'Port and service checks', 'VPN, routing and firewall rules', 'Clear evidence for escalations'] },
  { name: 'Endpoint security', short: 'Working EDR alerts through with your security team.', items: ['Alert, process and host details', 'Policy changes and agent health', 'Approved exclusions and remediation', 'Checking the outcome'] },
  { name: 'Monitoring and incidents', short: 'Useful alerts, clear ownership and fewer repeats.', items: ['Alert triage and impact', 'Updates, escalation and handover', 'Root cause and follow-up', 'Knowledge articles'] },
  { name: 'Automation', short: 'Small, maintainable scripts that remove manual work.', items: ['Bash and Python scripts', 'Changes tracked in Git', 'Ansible and Terraform workflows', 'Docker and deployment failures'] },
  { name: 'Microsoft 365', short: 'Sign-in, mail and collaboration problems, solved with evidence.', items: ['Sign-in and access problems', 'Service health and client setup', 'Mailbox and collaboration issues', 'Confirming the fix with the user'] },
  { name: 'Planned change', short: 'Approved, tested, reversible and written down.', items: ['Scope, impact and approval', 'Pre-checks and rollback plan', 'Maintenance windows', 'Validation and updated runbooks'] },
];
