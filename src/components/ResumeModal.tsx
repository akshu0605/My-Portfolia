import { Download, Printer, Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from './ui/dialog';
import { Button } from './ui/button';

export const RESUME_PDF_PATH = './Akshit_Jaswal_Resume_DotNet.pdf';

export async function downloadOrPreviewResume(onOpenPreview: () => void) {
  try {
    const response = await fetch(RESUME_PDF_PATH, { method: 'HEAD' });
    const contentType = response.headers.get('content-type') || '';
    if (response.ok && contentType.includes('application/pdf')) {
      const link = document.createElement('a');
      link.href = RESUME_PDF_PATH;
      link.download = 'Akshit_Jaswal_Resume_DotNet.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
  } catch {
    // Fallback to preview modal when direct PDF asset is unavailable
  }
  onOpenPreview();
}

interface ResumeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ResumeModal({ open, onOpenChange }: ResumeModalProps) {
  const handlePrint = () => {
    const printContent = document.getElementById('resume-printable-content');
    if (!printContent) {
      window.print();
      return;
    }
    const printWindow = window.open('', '_blank', 'width=900,height=1000');
    if (!printWindow) {
      window.print();
      return;
    }
    printWindow.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Akshit Jaswal - Resume</title>
  <style>
    body { font-family: Arial, Helvetica, sans-serif; color: #111827; margin: 32px; line-height: 1.45; font-size: 13px; }
    h1 { font-size: 24px; margin: 0 0 2px; text-align: center; }
    .subtitle { text-align: center; font-weight: 600; margin-bottom: 4px; }
    .contact { text-align: center; font-size: 12px; color: #374151; margin-bottom: 14px; }
    h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.04em; border-bottom: 1px solid #111827; padding-bottom: 2px; margin: 12px 0 6px; }
    p, li { margin: 2px 0; }
    ul { margin: 4px 0 6px 18px; padding: 0; }
    .row { display: flex; gap: 10px; margin: 2px 0; }
    .label { min-width: 130px; font-weight: 700; }
    @media print { body { margin: 18px; } }
  </style>
</head>
<body>
  ${printContent.innerHTML}
</body>
</html>`);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 250);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl max-h-[85vh] overflow-y-auto glass-heavy border-border text-foreground">
        <DialogHeader>
          <DialogTitle className="text-2xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Akshit Jaswal — Resume
          </DialogTitle>
          <DialogDescription className="text-foreground/70">
            Software Engineer (Fresher) • B.Tech CSE (AI/ML), VIT-AP University
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-wrap gap-3 py-2">
          <Button
            onClick={handlePrint}
            className="bg-primary hover:bg-primary/90 text-white"
          >
            <Printer className="mr-2 h-4 w-4" />
            Print / Save as PDF
          </Button>
          <Button
            variant="outline"
            onClick={() => window.open('https://github.com/akshu0605', '_blank')}
            className="border-primary/40 text-foreground hover:bg-primary/10"
          >
            <Github className="mr-2 h-4 w-4" />
            GitHub
          </Button>
          <Button
            variant="outline"
            onClick={() => window.open('https://in.linkedin.com/in/akshit-jaswal-7554172b7', '_blank')}
            className="border-primary/40 text-foreground hover:bg-primary/10"
          >
            <Linkedin className="mr-2 h-4 w-4" />
            LinkedIn
          </Button>
        </div>

        {/* Interactive Dark Preview */}
        <div className="space-y-5 text-sm text-foreground/85 border border-border rounded-xl p-5 bg-black/40">
          <div className="text-center border-b border-border pb-4 space-y-1">
            <h3 className="text-xl font-bold text-foreground">Akshit Jaswal</h3>
            <p className="text-primary font-medium">Software Engineer (Fresher)</p>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-foreground/70 pt-1">
              <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-primary" /> Himachal Pradesh, India</span>
              <span className="inline-flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-primary" /> +91 62305-85298</span>
              <span className="inline-flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-primary" /> akshitjaswalrajput@gmail.com</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-primary mb-1.5">Professional Summary</h4>
            <p className="leading-relaxed">
              Final-year B.Tech Computer Science and Engineering (AI/ML) student at VIT-AP University seeking a fresher Software Engineer role. Grounding in OOP, DSA and DBMS, with project experience in web applications, REST APIs and relational and NoSQL databases. Currently learning C#, ASP.NET Core and SQL Server to build a career in .NET development.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-primary mb-1.5">Technical Skills</h4>
            <div className="space-y-1 text-xs">
              <p><strong className="text-foreground">Programming:</strong> C, C++, Java, Python, JavaScript</p>
              <p><strong className="text-foreground">Core CS:</strong> Object-Oriented Programming, DSA, DAA, DBMS, Operating Systems, Computer Networks, Software Engineering</p>
              <p><strong className="text-foreground">Web:</strong> HTML, CSS, JavaScript, React, Tailwind CSS, Responsive Design</p>
              <p><strong className="text-foreground">Backend & APIs:</strong> Node.js, Express.js, REST APIs, OAuth 2.0 (Google), JWT</p>
              <p><strong className="text-foreground">Databases:</strong> PostgreSQL, MongoDB, Supabase</p>
              <p><strong className="text-foreground">Cloud & Tools:</strong> AWS, Oracle Cloud Infrastructure, Git, GitHub, Postman</p>
              <p><strong className="text-foreground">AI / ML:</strong> Machine Learning, Deep Learning (CNN), Generative AI, NLP, Google Colab</p>
              <p><strong className="text-foreground">Design:</strong> UI/UX Design, Figma, Wireframing, Prototyping</p>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-secondary mb-1.5">Currently Learning</h4>
            <div className="space-y-1 text-xs">
              <p><strong className="text-foreground">.NET:</strong> C#, .NET Core, ASP.NET Core, MVC, Web API, Blazor</p>
              <p><strong className="text-foreground">Database:</strong> Microsoft SQL Server, T-SQL, Stored Procedures, CTEs, Indexing, Query Optimization</p>
              <p><strong className="text-foreground">Design:</strong> SOLID Principles, Design Patterns, Microservices</p>
              <p><strong className="text-foreground">DevOps & Process:</strong> Docker, Kubernetes, CI/CD, Agile/Scrum</p>
              <p><strong className="text-foreground">Web & AI Tools:</strong> Bootstrap, jQuery, AI-assisted coding (GitHub Copilot)</p>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-primary mb-1.5">Experience</h4>
            <div className="space-y-2 text-xs">
              <div>
                <p className="font-semibold text-foreground">UI/UX Design Intern — Design House | Six-Month Paid Internship</p>
                <ul className="list-disc pl-5 space-y-0.5 text-foreground/80">
                  <li>Worked on UI/UX design for real-world project requirements, translating client needs into functional design solutions.</li>
                  <li>Gained professional experience in teamwork, communication, design thinking and end-to-end project development.</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-foreground">Tech Team Head — CodeChef Campus Chapter</p>
                <ul className="list-disc pl-5 space-y-0.5 text-foreground/80">
                  <li>Led the technical team, driving coding events, competitive programming initiatives and campus technical activities.</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-primary mb-1.5">Projects</h4>
            <ul className="list-disc pl-5 space-y-1 text-xs text-foreground/80">
              <li><strong className="text-foreground">FinMax (Capstone):</strong> Personal finance platform covering financial tracking, budgeting, expense management and analytics.</li>
              <li><strong className="text-foreground">HealthLink:</strong> Centralized healthcare platform storing patient records under a Unique Patient ID for sharing with government and private hospitals; AES-256 encryption, FHIR/HL7-based interoperability concepts and healthcare-focused UI/UX.</li>
              <li><strong className="text-foreground">Student Performance Prediction:</strong> ML system with a React frontend, Figma-designed UI and backend integration; models trained on CSV/Kaggle datasets in Google Colab.</li>
              <li><strong className="text-foreground">Samatva:</strong> Student mental health platform with analysis, counsellor connection, awareness sessions, games and a self-rating scale.</li>
              <li><strong className="text-foreground">NutriMax:</strong> Nutrition tracker for Indian diets with calorie and macro logging, food recognition and meal suggestions.</li>
              <li><strong className="text-foreground">SipMax:</strong> Hydration app using weather data and step tracking to suggest water intake.</li>
              <li><strong className="text-foreground">Dog Breed Classification:</strong> Image classification using Convolutional Neural Networks.</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-primary mb-1.5">Education</h4>
            <p className="text-xs">
              <strong className="text-foreground">B.Tech, Computer Science and Engineering (AI and Machine Learning)</strong> — VIT-AP University | Currently in Fourth Year, First Semester
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-primary mb-1.5">Achievements & Certifications</h4>
            <ul className="list-disc pl-5 space-y-1 text-xs text-foreground/80">
              <li>9th position in a national-level hackathon at BITS Pilani; Smart India Hackathon, progressed to Round 3.</li>
              <li>&ldquo;Predictive Maintenance of Generators and Industrial Motors&rdquo; ranked Top 5 at the External Engineering Expo.</li>
              <li>Project selected for the Internal Engineering Expo at VIT-AP University.</li>
              <li>Certifications: AWS; Oracle Cloud Infrastructure; Oracle Generative AI.</li>
            </ul>
          </div>
        </div>

        {/* Hidden Clean Printable Version */}
        <div id="resume-printable-content" className="hidden">
          <h1>Akshit Jaswal</h1>
          <div className="subtitle">Software Engineer (Fresher)</div>
          <div className="contact">
            Himachal Pradesh, India | 6230585298 | akshitjaswalrajput@gmail.com | LinkedIn | GitHub
          </div>

          <h2>Professional Summary</h2>
          <p>
            Final-year B.Tech Computer Science and Engineering (AI/ML) student at VIT-AP University seeking a fresher Software Engineer role. Grounding in OOP, DSA and DBMS, with project experience in web applications, REST APIs and relational and NoSQL databases. Currently learning C#, ASP.NET Core and SQL Server to build a career in .NET development.
          </p>

          <h2>Technical Skills</h2>
          <div className="row"><span className="label">Programming</span><span>C, C++, Java, Python, JavaScript</span></div>
          <div className="row"><span className="label">Core CS</span><span>Object-Oriented Programming, DSA, DAA, DBMS, Operating Systems, Computer Networks, Software Engineering</span></div>
          <div className="row"><span className="label">Web</span><span>HTML, CSS, JavaScript, React, Tailwind CSS, Responsive Design</span></div>
          <div className="row"><span className="label">Backend & APIs</span><span>Node.js, Express.js, REST APIs, OAuth 2.0 (Google), JWT</span></div>
          <div className="row"><span className="label">Databases</span><span>PostgreSQL, MongoDB, Supabase</span></div>
          <div className="row"><span className="label">Cloud & Tools</span><span>AWS, Oracle Cloud Infrastructure, Git, GitHub, Postman</span></div>
          <div className="row"><span className="label">AI / ML</span><span>Machine Learning, Deep Learning (CNN), Generative AI, NLP, Google Colab</span></div>
          <div className="row"><span className="label">Design</span><span>UI/UX Design, Figma, Wireframing, Prototyping</span></div>

          <h2>Currently Learning</h2>
          <div className="row"><span className="label">.NET</span><span>C#, .NET Core, ASP.NET Core, MVC, Web API, Blazor</span></div>
          <div className="row"><span className="label">Database</span><span>Microsoft SQL Server, T-SQL, Stored Procedures, CTEs, Indexing, Query Optimization</span></div>
          <div className="row"><span className="label">Design</span><span>SOLID Principles, Design Patterns, Microservices</span></div>
          <div className="row"><span className="label">DevOps & Process</span><span>Docker, Kubernetes, CI/CD, Agile/Scrum</span></div>
          <div className="row"><span className="label">Web & AI Tools</span><span>Bootstrap, jQuery, AI-assisted coding (GitHub Copilot)</span></div>

          <h2>Experience</h2>
          <p><strong>UI/UX Design Intern — Design House | Six-Month Paid Internship</strong></p>
          <ul>
            <li>Worked on UI/UX design for real-world project requirements, translating client needs into functional design solutions.</li>
            <li>Gained professional experience in teamwork, communication, design thinking and end-to-end project development.</li>
          </ul>
          <p><strong>Tech Team Head — CodeChef Campus Chapter</strong></p>
          <ul>
            <li>Led the technical team, driving coding events, competitive programming initiatives and campus technical activities.</li>
          </ul>

          <h2>Projects</h2>
          <ul>
            <li><strong>FinMax (Capstone):</strong> Personal finance platform covering financial tracking, budgeting, expense management and analytics. github.com/akshu0605/FinMax</li>
            <li><strong>HealthLink:</strong> Centralized healthcare platform storing patient records under a Unique Patient ID for sharing with government and private hospitals; AES-256 encryption, FHIR/HL7-based interoperability concepts and healthcare-focused UI/UX.</li>
            <li><strong>Student Performance Prediction:</strong> ML system with a React frontend, Figma-designed UI and backend integration; models trained on CSV/Kaggle datasets in Google Colab.</li>
            <li><strong>Samatva:</strong> Student mental health platform with analysis, counsellor connection, awareness sessions, games and a self-rating scale.</li>
            <li><strong>NutriMax:</strong> Nutrition tracker for Indian diets with calorie and macro logging, food recognition and meal suggestions.</li>
            <li><strong>SipMax:</strong> Hydration app using weather data and step tracking to suggest water intake.</li>
            <li><strong>Dog Breed Classification:</strong> Image classification using Convolutional Neural Networks.</li>
          </ul>

          <h2>Education</h2>
          <p><strong>B.Tech, Computer Science and Engineering (AI and Machine Learning)</strong></p>
          <p>VIT-AP University | Currently in Fourth Year, First Semester</p>

          <h2>Achievements & Certifications</h2>
          <ul>
            <li>9th position in a national-level hackathon at BITS Pilani; Smart India Hackathon, progressed to Round 3.</li>
            <li>&ldquo;Predictive Maintenance of Generators and Industrial Motors&rdquo; ranked Top 5 at the External Engineering Expo.</li>
            <li>Project selected for the Internal Engineering Expo at VIT-AP University.</li>
            <li>Certifications: AWS; Oracle Cloud Infrastructure; Oracle Generative AI.</li>
          </ul>
        </div>

        <div className="flex justify-end pt-2">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="border-border">
            <Download className="mr-2 h-4 w-4 hidden" />
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
