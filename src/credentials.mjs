// Public issuer pages and images were checked against the two Credly profiles
// linked from the owner's LinkedIn credentials. Keep course illustrations
// separate from issued badge images. Use the original issue for a repeated badge.
const courses = [
  // title, issuer, date, field, illustration, optional Credly badge and badge image
  ['Building AI-Powered Search with MongoDB Vector Search','MongoDB','Aug 2026','AI','brain',
   '61794be6-4496-4989-aaf2-ee35f18de4af','730e9c82-7869-4288-b580-9f8500a94465/blob'],
  ['Building with the Claude API','Anthropic Education','May 2026','AI','code'],
  ['Applied Data Science Lab','WorldQuant University','Dec 2025','Data','chart',
   'e7f953b8-2d3a-47ae-a2f1-77fc5aadedf3','876b01ef-23aa-4a29-b6d2-56c230b89935/image.png'],
  ['CRUD Operations in MongoDB','MongoDB','Aug 2026','Data','data',
   '996e18a1-0222-475d-ae6a-a229f376b1d5','d8f7a9d6-dad9-40cc-b389-a343d2d72a9e/blob'],
  ['From Relational Model (SQL) to MongoDB’s Document Model','MongoDB','Aug 2026','Data','layers',
   '88f7eab5-3567-44ed-a20f-1b8835f94dfa','234edfc5-0177-46e7-a61a-071f060af2f6/blob'],
  ['MongoDB Schema Design Patterns and Anti-patterns','MongoDB','Aug 2026','Data','data',
   'd99ed8ba-08e0-4c1f-b5ae-4a3cc793fa03','71a08fbf-178b-4342-9b17-a5239942846c/blob'],
  ['GenAI-Powered Data Analytics Job Simulation','Forage','Jun 2025','AI','chart'],
  ['MongoDB Basics for Students','MongoDB','Jun 2025','Data','data',
   '64f0d7aa-5f5b-404a-bdc6-b644d18faf1d','08974f21-b24f-4a0e-be9d-4ae904907259/blob'],
  ['Master Data Management for Beginners','TCS iON','Jun 2025','Data','data'],
  ['Introduction to Data Engineering and Big Data','GUVI / HCL','Jun 2025','Data','layers'],
  ['Artificial Intelligence Fundamentals','IBM SkillsBuild','Jan 2025','AI','brain',
   'cbc0a65f-f018-458e-8f8c-72ecfc27a5d2','82b908e1-fdcd-4785-9d32-97f11ccbcf08/image.png'],
  ['AI Fundamentals with IBM SkillsBuild','Cisco','Jan 2025','AI','brain',
   'e2fd082f-1e3b-4f03-9467-e80177d4a16b','26c21273-c0ab-485b-98a7-f1212dcb82b8/image.png'],
  ['Introduction to IoT','Cisco Networking Academy','Dec 2024','Systems','brain',
   '8fbcef6e-7d46-4937-93e8-71ef80123a6e','fce226c2-0f13-4e17-b60c-24fa6ffd88cb/Intro2IoT.png'],
  ['Introduction to Data Science','Cisco Networking Academy','Dec 2024','Data','chart',
   'e44db955-a701-4766-8af8-f23e8957c59f','b38a42e0-dc58-4ce2-b6c0-28d978e8aaad/image.png'],
  ['Introduction to Modern AI','Cisco Networking Academy','Dec 2024','AI','brain',
   '0138ebbe-d375-4abf-9e34-448db5f8ea01','e2d12302-10f9-40d4-8ff1-066a7008b61d/blob'],
  ['Python for Data Science','IBM','Nov 2024','Data','code',
   '335f7207-63f4-4c71-b5dd-c62cb0deabcf','b40db465-587f-45eb-a854-af8630a630e7/blob'],
  ['Introduction to Cybersecurity','Cisco Networking Academy','Oct 2024','Systems','terminal',
   'dc5c16b9-c081-46d1-a83e-0ea5d3e53cbf','af8c6b4e-fc31-47c4-8dcb-eb7a2065dc5b/I2CS__1_.png'],
  ['AI/ML for Geodata Analysis','ISRO / IIRS','Aug 2024','AI','globe']
];

export default courses.map(([name,issuer,date,field,illustration,badge,image]) => ({
  name, issuer, date, field, illustration,
  href: badge && 'https://www.credly.com/badges/' + badge,
  image: image && 'https://images.credly.com/images/' + image
}));
