export type ProjectCaseStudy = {
  title: string;
  subtitle: string;
  summary: string;
  role: string;
  company: string;
  applicationUrl: string;
  technologies: readonly string[];
  problem: string;
  contributions: readonly { title: string; description: string }[];
  decisions: readonly { title: string; description: string }[];
  workflowTitle: string;
  workflow: readonly { title: string; description: string }[];
  results: readonly string[];
  evidence: string;
  evidenceImages: readonly {
    src: string;
    width: number;
    height: number;
    title: string;
    alt: string;
    caption: string;
  }[];
};

export const ECHARTING_CASE_STUDY = {
  title: 'E-Charting',
  subtitle: 'Full-stack contributions to a clinical charting system.',
  summary:
    'I extended an existing hospital charting system with prescription sheets, account maintenance, and authenticated examination PDF viewing across React, ASP.NET Core, and SQL Server.',
  role: 'Full-Stack Web Developer',
  company: 'Comlogik Business Systems',
  applicationUrl: 'https://webhims-echart.comlogikph.com/',
  technologies: [
    'React',
    'TypeScript',
    'ASP.NET Core',
    'SQL Server',
    'Dapper',
    'TanStack Query',
  ],
  problem:
    'Clinical charting brings together patient records, prescriptions, and examination results. My work extended an existing team-built application so these tasks could be handled within its patient-specific workflow, with matching frontend screens and backend operations.',
  contributions: [
    {
      title: 'Prescription sheets',
      description:
        'Added a React prescription-entry screen with medicine, frequency, quantity, and remarks fields, form validation, and a finalization action. Implemented the matching .NET endpoints, data models, and SQL operations to save and retrieve prescriptions for a patient case.',
    },
    {
      title: 'Examination PDF viewing',
      description:
        'Updated the examination viewer to load PDFs through authenticated API requests. Added the backend endpoint and patient/result lookup, scoped frontend queries and selections to the current user and patient, and provided a retry action for failed PDF loads.',
    },
    {
      title: 'Account and profile maintenance',
      description:
        'Added email and password change forms with validation and connected backend operations. Also contributed doctor-profile editing and smaller improvements to form search, notifications, and account display.',
    },
  ],
  decisions: [
    {
      title: 'Load results through the API',
      description:
        'The earlier viewer loaded a filename URL directly. I changed it to request a PDF using the selected patient and result identifiers, with the signed-in user’s authorization header. The new endpoint participates in the application’s existing patient-access checks.',
    },
    {
      title: 'Keep viewer state patient-specific',
      description:
        'I included user and patient context in the examination query keys and PDF selection. A selection from a previous context is no longer used when that context changes. This applies to both the result list and the examination filters.',
    },
    {
      title: 'Stream the file from the backend',
      description:
        'The endpoint resolves the PDF filename using a parameterized patient/result query, checks the filename, and returns a file stream with range support. It distinguishes a missing result from a temporarily unavailable file and sets a no-store response policy.',
    },
  ],
  workflowTitle: 'Examination PDF workflow',
  workflow: [
    {
      title: 'Select a result',
      description: 'React keeps the selection within the current user and patient context.',
    },
    {
      title: 'Request the PDF',
      description: 'The viewer sends an authenticated request to the ASP.NET Core API.',
    },
    {
      title: 'Resolve and stream',
      description: 'The API looks up the patient’s result and streams the matching PDF.',
    },
  ],
  results: [
    'Added prescription entry, retrieval, and finalization across the interface, API, and database layers.',
    'Replaced direct filename-based PDF viewing with an authenticated, patient-specific retrieval path and an in-viewer retry action.',
    'Extended account and doctor-profile maintenance within the existing application.',
  ],
  evidence:
    'The contributions above are traceable to my frontend and backend Git commits. E-Charting is a team project; this case study focuses on the features I contributed.',
  evidenceImages: [
    {
      src: '/case-studies/echarting-prescription.jpg',
      width: 1440,
      height: 470,
      title: 'Prescription entry',
      alt: 'E-Charting prescription-entry component with two clearly fictional demonstration items.',
      caption:
        'The prescription-entry component with synthetic entries, editable fields, and save and finalization controls.',
    },
    {
      src: '/case-studies/echarting-examination.jpg',
      width: 1440,
      height: 900,
      title: 'Examination PDF viewer',
      alt: 'E-Charting examination list and PDF viewer displaying an explicitly labeled synthetic report.',
      caption:
        'The examination viewer loading a local demonstration PDF through its real request and rendering code. The report and API response are synthetic.',
    },
  ],
} as const satisfies ProjectCaseStudy;

export const WEBHIMS_CASE_STUDY = {
  title: 'WEBHIMS',
  subtitle: 'Connecting hospital administration, billing, and reporting.',
  summary:
    'I contributed React interfaces and .NET backend features for doctor scheduling, billing deductions, and PDF reporting within an existing hospital information management system.',
  role: 'Full-Stack Web Developer',
  company: 'Comlogik Business Systems',
  applicationUrl: 'https://webhims.comlogikph.com/',
  technologies: [
    'React',
    'TypeScript',
    'Ant Design',
    'TanStack Query',
    'ASP.NET Core',
    'SQL Server',
    'Dapper',
  ],
  problem:
    'Hospital administration spans connected workflows: doctor availability, patient billing, cashier activity, and financial reports. Extending these workflows meant keeping React forms, API validation, existing database procedures, and report output aligned within a shared application.',
  contributions: [
    {
      title: 'Doctor scheduling and utilities',
      description:
        'Improved doctor-schedule and unavailable-date forms, including validation, save feedback, and duplicate-submit guards. Added backend checks for active doctors, valid time ranges, existing records, and overlapping schedules within the audited write workflow.',
    },
    {
      title: 'Billing deductions',
      description:
        'Added funding-source support across billing screens and backend projections. Implemented allocation helpers that round to cents and cap deductions to the available amount, with corresponding handling in billing and cashier responses.',
    },
    {
      title: 'Report printing',
      description:
        'Extended report-index screens and API requests with a table-line display option. Implemented shared backend formatting for PDF report tables across financial and operational report flows.',
    },
  ],
  decisions: [
    {
      title: 'Validate beyond the form',
      description:
        'The schedule form checks that the end time follows the start time. The API also checks the doctor, record, and overlapping schedules. These checks run within the existing transaction and audit flow; the authenticated user supplies the audit identity.',
    },
    {
      title: 'Bound deduction allocations',
      description:
        'The frontend allocation helper uses cent-based arithmetic and limits each applied amount to the remaining funding pool and available charge. The backend projections include the funding amounts in billing and cashier output. This keeps the change connected across the screens that consume it.',
    },
    {
      title: 'Share report-formatting behavior',
      description:
        'I passed the selected report option through typed API filters to a shared PDF layout helper. The helper changes report table borders while preserving header treatment, so each report does not need its own version of the same formatting logic.',
    },
  ],
  workflowTitle: 'Doctor schedule save workflow',
  workflow: [
    {
      title: 'Validate the form',
      description: 'React checks required fields and time order, then shows progress while saving.',
    },
    {
      title: 'Check the request',
      description: 'The API applies permissions and validates the doctor, record, and schedule range.',
    },
    {
      title: 'Save with attribution',
      description: 'The existing transaction and audit flow records the change before the schedule list refreshes.',
    },
  ],
  results: [
    'Extended doctor scheduling with frontend validation, server-side overlap checks, and audited save handling.',
    'Added funding-source allocation and display support across billing and cashier workflows.',
    'Added a shared table-line option for PDF reports through the report screens and backend renderers.',
  ],
  evidence:
    'Matching frontend and backend commits document these contributions under my Git identity. WEBHIMS is a team project; the work described here covers selected features I implemented and improved.',
  evidenceImages: [
    {
      src: '/case-studies/webhims-doctor-schedule.jpg',
      width: 1440,
      height: 740,
      title: 'Doctor schedule editor',
      alt: 'WEBHIMS doctor-schedule table and edit dialog populated with fictional clinicians.',
      caption:
        'The schedule table and edit dialog rendered from the existing components with fictional clinicians and availability.',
    },
    {
      src: '/case-studies/webhims-report-options.jpg',
      width: 1440,
      height: 900,
      title: 'Financial report options',
      alt: 'WEBHIMS financial report selector with General Journal selected, date filters, and table grid lines enabled.',
      caption:
        'The report selector with date filters and the table-grid-lines option enabled. No financial records are loaded.',
    },
  ],
} as const satisfies ProjectCaseStudy;
