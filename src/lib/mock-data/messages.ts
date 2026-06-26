import { ContactMessage } from "@/types/message";

export const mockMessages: ContactMessage[] = [
  {
    id: "msg_1",
    name: "John Doe",
    email: "john.doe@example.com",
    subject: "Project Inquiry - E-commerce Site",
    message:
      "Hi, I came across your portfolio and I'm impressed with your e-commerce project. I'd like to discuss building a similar platform for my business. Could we schedule a call this week?",
    status: "unread",
    createdAt: "2026-06-24T09:30:00Z",
  },
  {
    id: "msg_2",
    name: "Lisa Wang",
    email: "lisa.wang@startup.io",
    subject: "Freelance Backend Developer Needed",
    message:
      "We're a small startup looking for a backend developer to help us build out our API infrastructure. Your experience with Node.js and MongoDB looks like a great fit. Are you available for contract work?",
    status: "unread",
    createdAt: "2026-06-23T14:15:00Z",
  },
  {
    id: "msg_3",
    name: "Carlos Mendes",
    email: "carlos.m@designstudio.com",
    subject: "Collaboration Opportunity",
    message:
      "Hello! I run a small design studio and we frequently need a developer to bring our designs to life. Your work on the SaaS landing kit caught our eye. Let's connect.",
    status: "read",
    createdAt: "2026-06-22T11:00:00Z",
  },
  {
    id: "msg_4",
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    subject: "Question about your tech stack",
    message:
      "Hi, I'm curious what stack you'd recommend for a real-time chat application similar to the one in your portfolio. Would love to pick your brain for 15 minutes if you have time.",
    status: "read",
    createdAt: "2026-06-20T08:45:00Z",
  },
  {
    id: "msg_5",
    name: "Tom Becker",
    email: "tom.becker@agency.co",
    subject: "Job Opportunity - Senior Developer",
    message:
      "We have an opening for a Senior Full Stack Developer role at our agency, fully remote. Your portfolio is exactly the kind of work we're looking for. Interested in chatting?",
    status: "archived",
    createdAt: "2026-06-15T16:20:00Z",
  },
  {
    id: "msg_6",
    name: "Emily Clarke",
    email: "emily.clarke@example.com",
    subject: "Loved your blog post on MongoDB schema design",
    message:
      "Just wanted to say your article on MongoDB schema design really helped me understand embedding vs referencing. Thanks for sharing your knowledge!",
    status: "read",
    createdAt: "2026-06-10T19:05:00Z",
  },
  {
    id: "msg_7",
    name: "Ahmed Hassan",
    email: "ahmed.hassan@example.com",
    subject: "Mobile App Development Quote",
    message:
      "We need a quote for developing a fitness tracking mobile app similar to the one shown in your projects. Can you share your rates and availability?",
    status: "unread",
    createdAt: "2026-06-25T07:10:00Z",
  },
];
