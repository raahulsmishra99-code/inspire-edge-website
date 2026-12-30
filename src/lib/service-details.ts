import type { ServiceSlug } from './service-catalog';

type ServiceDetail = {
  introduction: string;
  offerings: { title: string; description: string }[];
  brief: string[];
  questions: { question: string; answer: string }[];
  related: [ServiceSlug, ServiceSlug];
};

export const serviceDetails: Record<ServiceSlug, ServiceDetail> = {
  'financial-services': {
    introduction: 'Plan for the next stage of your business with a clearer view of your finances, the decisions ahead, and the risks worth discussing.',
    offerings: [
      { title: 'Financial planning', description: 'Identify the decisions your plan needs to support, from setting budgets and managing cash flow to preparing for a new investment in the business.' },
      { title: 'Investment advisory enquiries', description: 'Tell us what decision you are considering so the scope, suitability and relevant qualifications can be established before any engagement.' },
      { title: 'Risk management', description: 'Review the financial exposures that matter to your business and decide which questions or gaps need attention first.' },
    ],
    brief: [
      'The decision you need to make and when you need to make it.',
      'Your business stage and the level of planning or reporting already in place.',
      'Any constraints the work needs to account for, without sending account records or other sensitive information in your first message.',
    ],
    questions: [
      { question: 'Can I start with a specific decision?', answer: 'Yes. Describe the decision and your deadline so the first conversation can focus on the work involved.' },
      { question: 'Should I send financial statements with my enquiry?', answer: 'Start with a short description of your goal. Agree how to share any sensitive material after the initial conversation.' },
    ],
    related: ['optimisation', 'outsourcing-services'],
  },
  infrastructure: {
    introduction: 'Bring your IT infrastructure, networks and systems into line with the way your business operates and the capacity it needs next.',
    offerings: [
      { title: 'IT infrastructure', description: 'Scope the equipment, cloud or on-site resources, and operational requirements for a new setup or upgrade.' },
      { title: 'Network solutions', description: 'Define connectivity and coverage across locations, with attention to how staff, equipment and applications use the network.' },
      { title: 'System integration', description: 'Map the systems that need to exchange information and identify dependencies before planning the integration.' },
    ],
    brief: [
      'The locations, users or teams the setup needs to support.',
      'A summary of the existing systems and the problem you are seeing.',
      'Any planned move, rollout date, change window or downtime constraint.',
    ],
    questions: [
      { question: 'Can we discuss an upgrade to an existing setup?', answer: 'Yes. A short outline of the current setup and the constraints is enough to start a conversation.' },
      { question: 'What if several vendors are involved?', answer: 'Mention who manages each existing system so the discussion can cover permissions, dependencies and handover.' },
    ],
    related: ['optimisation', 'solar-power-services'],
  },
  'education-services': {
    introduction: 'Plan workforce training around a skill your team needs to use on the job, from a focused workshop to a broader development programme.',
    offerings: [
      { title: 'Corporate training', description: 'Define the learning goals, audience and format for training that addresses a specific workplace need.' },
      { title: 'Skill development', description: 'Identify what participants should be able to do after the programme and where practice or assessment fits.' },
      { title: 'Certification programmes', description: 'Discuss whether a recognised credential is needed and confirm the provider, eligibility and assessment requirements during scoping.' },
    ],
    brief: [
      'The skill or workplace outcome you want the team to work towards.',
      'The number of participants and their current level of experience.',
      'Your preferred format, location and any credential or assessment requirements.',
    ],
    questions: [
      { question: 'Can training be planned for different experience levels?', answer: 'Include the roles and starting skill levels in your enquiry so different learning needs can be considered when defining the scope.' },
      { question: 'How should I raise a certification requirement?', answer: 'Include the name of the credential or awarding body if known. The scope discussion can then cover availability and eligibility.' },
    ],
    related: ['outsourcing-services', 'optimisation'],
  },
  optimisation: {
    introduction: 'Work through where tasks get delayed, duplicated or lost between teams. Use that understanding to design a workflow people can use consistently.',
    offerings: [
      { title: 'Process analysis', description: 'Map how the work actually gets done and where handoffs, exceptions or repeated tasks cause friction.' },
      { title: 'Process creation and workflow optimisation', description: 'Define steps, ownership and checkpoints for a new process or a clearer version of an existing one.' },
      { title: 'Automation enablement', description: 'Identify repeatable steps suitable for automation and the controls or human decisions the workflow still needs.' },
    ],
    brief: [
      'The workflow to review and the teams involved.',
      'Examples of delays, rework or exceptions that are common today.',
      'The current tools and what a successful change would look like.',
    ],
    questions: [
      { question: 'Do we need to decide on software first?', answer: 'No. Start with the workflow and the result you want. Any changes to your tools can be considered once the problem is clear.' },
      { question: 'Can we focus on a single workflow?', answer: 'Yes. Give one concrete example, such as an approval or a handover, so the discussion can start with an identifiable process.' },
    ],
    related: ['infrastructure', 'outsourcing-services'],
  },
  'outsourcing-services': {
    introduction: 'Define the work you need additional capacity for and the level of ownership you expect, whether that is help with a role, a project or an ongoing function.',
    offerings: [
      { title: 'Staff augmentation', description: 'Describe the roles, skills and time period required to add capacity alongside your existing team.' },
      { title: 'Project outsourcing', description: 'Clarify the project outputs, decision-makers and handover requirements before defining the work.' },
      { title: 'Managed services', description: 'Scope an ongoing service around what it should cover, how performance will be reviewed and where issues should be escalated.' },
    ],
    brief: [
      'The work, roles or outcomes you want covered.',
      'The expected duration, location and working hours.',
      'The responsibilities your internal team will retain and how the work should be reviewed.',
    ],
    questions: [
      { question: 'How do we choose between staff and project support?', answer: 'Explain whether your team is managing the daily work or looking for an agreed output. That distinction helps define which arrangement to discuss.' },
      { question: 'Can an ongoing requirement include a handover period?', answer: 'Include any transition period, access needs and existing process documentation when describing the current setup.' },
    ],
    related: ['education-services', 'optimisation'],
  },
  'solar-power-services': {
    introduction: 'Discuss rooftop solar around your site, electricity use and operating needs, from initial design and installation through ongoing maintenance.',
    offerings: [
      { title: 'Rooftop solar design', description: 'Start with the site, roof arrangement and electricity use to understand which design questions need a closer assessment.' },
      { title: 'EPC and installation', description: 'Scope engineering, procurement and construction, including installation access, responsibilities, and commissioning considerations.' },
      { title: 'Operations and maintenance', description: 'Discuss the monitoring, maintenance and reporting needed for a new or existing solar installation.' },
    ],
    brief: [
      'The site location and whether the rooftop is existing or planned.',
      'Approximate electricity use or what you want the project to achieve.',
      'Any access limitations, operating hours or issues with an existing installation.',
    ],
    questions: [
      { question: 'Can we discuss solar before we know the system size?', answer: 'Yes. Site details and approximate electricity use are useful starting points. Sizing and costs require a more detailed assessment.' },
      { question: 'Can I enquire about maintenance for an existing system?', answer: 'Yes. Share the approximate age and size of the system, along with the problem or monitoring requirement you want to discuss.' },
    ],
    related: ['infrastructure', 'optimisation'],
  },
};
