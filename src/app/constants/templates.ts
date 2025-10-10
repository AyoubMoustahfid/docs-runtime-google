export const templates = [
    { 
        id: "blank", 
        label: "Blank Document", 
        imageUrl: "/blank-document.svg",
        initialContent: ""
    },
    { 
        id: "software-proposal", 
        label: "Software development proposal", 
        imageUrl: "/software-proposal.svg",
        initialContent:`
            <h1>Software Development Proposal</h1>
            <h2>Project Overview</h2>
            <p>Brief description of the proposed software development project.</p>

            <h2>Scope of Work</h2>
            <p>Detailed breakdown of project deliverables and requirement.</p>

            <h2>Timeline</h2>
            <p>Project milestones and delivery schedule.</p>

            <h2>Budget</h2>
            <p>Cost breakdown and payment terms.</p>
        `
    },
    { 
        id: "project-proposal", 
        label: "Project proposal", 
        imageUrl: "/project-proposal.svg",
        initialContent:`
            <h1>Project Proposal</h1>
            <h2>Execution Summary</h2>
            <p>Brief overview of the project proposal.</p>

            <h2>Project Goals</h2>
            <p>Key objectives and expected outcomes.</p>

            <h2>Implementation Plan</h2>
            <p>Strategy and methodology for project execution.</p>

            <h2>Resources Required</h2>
            <p>Team, equipment, and budget requirements.</p>
        `
    },
    { 
        id: "business-letter", 
        label: "Business letter", 
        imageUrl: "/business-letter.svg",
        initialContent:`
            <h1>Business Letter</h1>
            <p>This is a business letter template.</p>
        `
    },
    { 
        id: "resume", 
        label: "Resume", 
        imageUrl: "/resume.svg",
        initialContent:`
            <h1>[Your Name]</h1>
            <p>[Contact Information].</p>

            <h2>Professional Summary</h2>
            <p>Brief overview of your professional background and key strengths.</p>

            <h2>Work Experience</h2>
            <p>[Company Name] - [Position] <br> [Date Range].</p>

            <h2>Education</h2>
            <p>[Degree] - [Institution] <br> [Graduation].</p>

            <h2>Skills</h2>
            <p>List of relevant skills and competencies</p>
        `
    },
    { 
        id: "cover-letter", 
        label: "Cover letter", 
        imageUrl: "/cover-letter.svg",
        initialContent: `
            <p>[Your Name] <br>
            [Your Address] <br>
            [City, State ZIP]
            </p>

            <p> [Date] </p>

            <p>[Recipient's Name]<br>
            [Company Name]<br>
            [Company Address]
            </p>
            <p>Dear [Hiring Manager's Name],</p>

            <p>I am writing to express my interest in the [Job Title] position at [Company Name]. With my background in [Relevant Skills or Experience], I am confident in my ability to contribute effectively to your team.</p>

            <p>In my previous role at [Previous Company], I [mention a key achievement or responsibility]. I am particularly excited about this opportunity because [mention something specific about the company or role].</p>

            <p>Thank you for considering my application. I look forward to the opportunity to further discuss how I can contribute to your team.</p>

            <p>Sincerely,<br>[Your Name]</p>
        `
    },
    { 
        id: "letter", 
        label: "Letter", 
        imageUrl: "/letter.svg",
        initialContent: `
            <h1>Letter</h1>
            <p>Dear [Recipient's Name],</p>

            <p>I hope this letter finds you well. I am writing to [state your purpose clearly and concisely].</p>

            <p>[Include any necessary details, explanations, or context for your message.]</p>

            <p>Thank you for your time and attention. Please feel free to contact me if you need any further information.</p>

            <p>Sincerely,<br>[Your Name]</p>
        `
    }
]