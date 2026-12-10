export const templates = [
    {
        id: "blank",
        label: "Blank Document",
        imageUrl: "/blank-document.svg",
        initialContent: "",
    },
    {
        id: "software-proposal",
        label: "Software Development Proposal",
        imageUrl: "/software-proposal.svg",
        initialContent: `
      <h1>Software Development Proposal</h1>
      <h2>Project Overview</h2>
      <p>Brief Description Of The Proposed Software Development Project.</p>

      <h2>Scope Of Work</h2>
      <p>Detailed Breakdown Of Project Deliverables And Requirements.</p>

      <h2>Timeline</h2>
      <p>Project Milestones And Delivery Schedule.</p>

      <h2>Budget</h2>
      <p>Cost Breakdown And Payment Terms.</p>
    `,
    },
    {
        id: "project-proposal",
        label: "Project Proposal",
        imageUrl: "/project-proposal.svg",
        initialContent: `
      <h1>Project Proposal</h1>
      <h2>Executive Summary</h2>
      <p>Brief Overview Of The Project Proposal.</p>

      <h2>Project Goals</h2>
      <p>Key Objectives And Expected Outcomes.</p>

      <h2>Implementation Plan</h2>
      <p>Strategy And Methodology For Project Execution.</p>

      <h2>Resources Required</h2>
      <p>Team, Equipment, And Budget Requirements.</p>
    `,
    },
    {
        id: "business-letter",
        label: "Business Letter",
        imageUrl: "/business-letter.svg",
        initialContent: `
      <h1>Business Letter</h1>
      <p>This Is A Business Letter Template.</p>
    `,
    },
    {
        id: "resume",
        label: "Resume",
        imageUrl: "/resume.svg",
        initialContent: `
      <h1>[Your Name]</h1>
      <p>[Contact Information]</p>

      <h2>Professional Summary</h2>
      <p>Brief Overview Of Your Professional Background And Key Strengths.</p>

      <h2>Work Experience</h2>
      <p>[Company Name] - [Position]<br>
      [Date Range]</p>

      <h2>Education</h2>
      <p>[Degree] - [Institution]<br>
      [Graduation Year]</p>

      <h2>Skills</h2>
      <p>List Of Relevant Skills And Competencies.</p>
    `,
    },
    {
        id: "cover-letter",
        label: "Cover Letter",
        imageUrl: "/cover-letter.svg",
        initialContent: `
      <p>[Your Name]<br>
      [Your Address]<br>
      [City, State ZIP]</p>

      <p>[Date]</p>

      <p>[Recipient's Name]<br>
      [Company Name]<br>
      [Company Address]</p>

      <p>Dear [Recipient's Name],</p>

      <p>I Am Writing To Express My Interest In [Position] At [Company Name].</p>

      <p>Sincerely,<br>
      [Your Name]</p>
    `,
    },
    {
        id: "letter",
        label: "Letter",
        imageUrl: "/letter.svg",
        initialContent: `
      <p>Subject: [Email Subject]</p>

      <p>Dear [Recipient],</p>

      <p>I Hope This Email Finds You Well.</p>

      <p>[Email Body]</p>

      <p>Best Regards,<br>
      [Your Name]</p>
    `,
    },
];
