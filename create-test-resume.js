const { Document, Packer, Paragraph, TextRun, HeadingLevel } = require('docx');
const fs = require('fs');

async function createResumeDocx() {
  const doc = new Document({
    sections: [{
      children: [
        new Paragraph({
          text: "John Doe",
          heading: HeadingLevel.HEADING_1,
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: "Senior Software Engineer | Full Stack Developer",
              bold: true,
            }),
          ],
        }),
        new Paragraph({ text: "" }),

        // Contact Section
        new Paragraph({
          text: "CONTACT INFORMATION",
          heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({ text: "Email: john.doe@example.com" }),
        new Paragraph({ text: "Phone: (555) 123-4567" }),
        new Paragraph({ text: "GitHub: github.com/johndoe" }),
        new Paragraph({ text: "LinkedIn: linkedin.com/in/johndoe" }),
        new Paragraph({ text: "" }),

        // Professional Summary
        new Paragraph({
          text: "PROFESSIONAL SUMMARY",
          heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({
          text: "Experienced Full Stack Developer with 5+ years of expertise in building scalable web applications. Passionate about creating elegant solutions to complex problems using modern technologies. Strong background in React, Node.js, TypeScript, and cloud infrastructure."
        }),
        new Paragraph({ text: "" }),

        // Experience
        new Paragraph({
          text: "PROFESSIONAL EXPERIENCE",
          heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({ text: "" }),

        new Paragraph({
          children: [
            new TextRun({ text: "Senior Software Engineer", bold: true }),
            new TextRun({ text: " | Tech Corp Inc." }),
          ],
        }),
        new Paragraph({ text: "January 2023 - Present | San Francisco, CA" }),
        new Paragraph({ text: "• Led development of microservices architecture serving 1M+ users" }),
        new Paragraph({ text: "• Implemented CI/CD pipelines reducing deployment time by 60%" }),
        new Paragraph({ text: "• Mentored junior developers and conducted code reviews" }),
        new Paragraph({ text: "• Built RESTful APIs using Node.js and Express" }),
        new Paragraph({ text: "• Designed React-based admin dashboard with TypeScript" }),
        new Paragraph({ text: "" }),

        new Paragraph({
          children: [
            new TextRun({ text: "Full Stack Developer", bold: true }),
            new TextRun({ text: " | StartupXYZ" }),
          ],
        }),
        new Paragraph({ text: "June 2020 - December 2022 | Remote" }),
        new Paragraph({ text: "• Developed e-commerce platform handling $2M+ in annual revenue" }),
        new Paragraph({ text: "• Integrated payment systems (Stripe, PayPal)" }),
        new Paragraph({ text: "• Optimized database queries improving response time by 40%" }),
        new Paragraph({ text: "• Implemented real-time features using WebSockets" }),
        new Paragraph({ text: "• Created responsive UI with React and Tailwind CSS" }),
        new Paragraph({ text: "" }),

        new Paragraph({
          children: [
            new TextRun({ text: "Junior Developer", bold: true }),
            new TextRun({ text: " | WebSolutions" }),
          ],
        }),
        new Paragraph({ text: "January 2019 - May 2020 | New York, NY" }),
        new Paragraph({ text: "• Built customer-facing web applications" }),
        new Paragraph({ text: "• Collaborated with design team on UI/UX improvements" }),
        new Paragraph({ text: "• Maintained legacy codebases and fixed critical bugs" }),
        new Paragraph({ text: "" }),

        // Technical Skills
        new Paragraph({
          text: "TECHNICAL SKILLS",
          heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({ text: "Languages: JavaScript, TypeScript, Python, SQL, HTML, CSS" }),
        new Paragraph({ text: "Frontend: React, Next.js, Vue.js, Tailwind CSS, Material-UI, Framer Motion" }),
        new Paragraph({ text: "Backend: Node.js, Express, FastAPI, Django, GraphQL" }),
        new Paragraph({ text: "Databases: PostgreSQL, MongoDB, Redis, MySQL" }),
        new Paragraph({ text: "Cloud & DevOps: AWS, Google Cloud, Docker, Kubernetes, Vercel" }),
        new Paragraph({ text: "Tools: Git, Jest, Playwright, Webpack, Vite" }),
        new Paragraph({ text: "" }),

        // Projects
        new Paragraph({
          text: "NOTABLE PROJECTS",
          heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({ text: "" }),

        new Paragraph({
          children: [
            new TextRun({ text: "AI Portfolio Generator", bold: true }),
          ],
        }),
        new Paragraph({ text: "Automated portfolio website generator using AI technology" }),
        new Paragraph({ text: "Tech: React, TypeScript, Node.js, Gemini AI, Vite" }),
        new Paragraph({ text: "Features: Resume parsing, AI extraction, template generation, ZIP export" }),
        new Paragraph({ text: "" }),

        new Paragraph({
          children: [
            new TextRun({ text: "Real-Time Chat Application", bold: true }),
          ],
        }),
        new Paragraph({ text: "WebSocket-based chat application with authentication" }),
        new Paragraph({ text: "Tech: React, Socket.io, Node.js, MongoDB, Redis" }),
        new Paragraph({ text: "Features: Private messaging, file sharing, push notifications" }),
        new Paragraph({ text: "" }),

        new Paragraph({
          children: [
            new TextRun({ text: "E-Commerce Dashboard", bold: true }),
          ],
        }),
        new Paragraph({ text: "Comprehensive admin dashboard for online store management" }),
        new Paragraph({ text: "Tech: Next.js, PostgreSQL, Stripe API, Tailwind CSS" }),
        new Paragraph({ text: "Features: Analytics, inventory management, order processing" }),
        new Paragraph({ text: "" }),

        // Education
        new Paragraph({
          text: "EDUCATION",
          heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({
          children: [
            new TextRun({ text: "Bachelor of Science in Computer Science", bold: true }),
          ],
        }),
        new Paragraph({ text: "State University | 2015 - 2019 | GPA: 3.8/4.0" }),
        new Paragraph({ text: "" }),

        // Certifications
        new Paragraph({
          text: "CERTIFICATIONS",
          heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({ text: "• AWS Certified Solutions Architect - Associate (March 2023)" }),
        new Paragraph({ text: "• Google Cloud Professional Developer (November 2022)" }),
        new Paragraph({ text: "• MongoDB Certified Developer (June 2021)" }),
      ],
    }],
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync('sample-resume.docx', buffer);
  console.log('✅ Created sample-resume.docx');
  console.log(`📄 File size: ${buffer.length} bytes`);
}

createResumeDocx().catch(console.error);
