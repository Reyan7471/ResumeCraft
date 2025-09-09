import { type User, type InsertUser, type Template, type InsertTemplate, type Testimonial, type InsertTestimonial, type CV, type InsertCV } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getTemplates(): Promise<Template[]>;
  getTemplate(id: string): Promise<Template | undefined>;
  createTemplate(template: InsertTemplate): Promise<Template>;
  
  getTestimonials(): Promise<Testimonial[]>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  
  getCVs(userId?: string): Promise<CV[]>;
  getCV(id: string): Promise<CV | undefined>;
  createCV(cv: InsertCV): Promise<CV>;
  updateCV(id: string, cv: Partial<InsertCV>): Promise<CV | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private templates: Map<string, Template>;
  private testimonials: Map<string, Testimonial>;
  private cvs: Map<string, CV>;

  constructor() {
    this.users = new Map();
    this.templates = new Map();
    this.testimonials = new Map();
    this.cvs = new Map();
    this.seedData();
  }

  private seedData() {
    // Seed templates
    const templateData = [
      { name: "Professional Modern", category: "Professional", color: "bg-blue-500", gradient: "from-blue-50 to-white", description: "Clean and modern design perfect for corporate roles" },
      { name: "Creative Purple", category: "Creative", color: "bg-purple-500", gradient: "from-purple-50 to-pink-50", description: "Eye-catching design for creative professionals" },
      { name: "Executive Black", category: "Executive", color: "bg-gray-800", gradient: "from-gray-50 to-white", description: "Sophisticated design for senior positions" },
      { name: "Modern Green", category: "Modern", color: "bg-green-500", gradient: "from-green-50 to-blue-50", description: "Fresh and contemporary styling" },
      { name: "Simple Clean", category: "Simple", color: "bg-gray-600", gradient: "from-white to-white", description: "Minimalist approach for any industry" },
      { name: "Creative Orange", category: "Creative", color: "bg-orange-500", gradient: "from-orange-50 to-red-50", description: "Bold and vibrant for creative roles" },
    ];

    templateData.forEach(template => {
      const id = randomUUID();
      this.templates.set(id, { ...template, id, isPopular: 0 });
    });

    // Seed testimonials
    const testimonialData = [
      {
        name: "Sonia",
        title: "Spruce up your CV with Livecareer",
        content: "I definitely recommend Livecareer to all job seekers - for designing CVs and job hunting.",
        date: "Jan 8, 2019",
        rating: 5
      },
      {
        name: "Tove Johansson",
        title: "I needed an updated CV but didn't know where to start.",
        content: "As a result of using the site I secured a new job within 2 weeks. Thanks.",
        date: "Sep 29, 2020",
        rating: 5
      },
      {
        name: "Chris",
        title: "Easy to use and extremely helpful",
        content: "Would thoroughly recommend it if you are building your CV.",
        date: "Oct 26, 2020",
        rating: 5
      },
      {
        name: "Bill Mann",
        title: "Easy to use and very professional",
        content: "Type the job you're applying for and it fills your cv professionally.",
        date: "Oct 21, 2020",
        rating: 5
      },
      {
        name: "Kerry Haves",
        title: "Brilliant Professional CV builder",
        content: "Easy to do and worked for me - got offered a job the same day! Definitely recommend it.",
        date: "Aug 24, 2020",
        rating: 5
      },
      {
        name: "Lucian Sabau",
        title: "Best website for creating a resume and a cover letter",
        content: "Very happy and I recommend it if you need to change your career.",
        date: "Aug 11, 2020",
        rating: 5
      },
      {
        name: "Alicja Tokarek",
        title: "A useful tool!",
        content: "An excellent service! Gives plentiful useful tips available to you every step of the way.",
        date: "Updated Jul 16, 2020",
        rating: 5
      },
      {
        name: "E. Rogers",
        title: "Great website, will recommend to everyone",
        content: "I never write reviews, this is the first one but I honestly am so impressed with this website.",
        date: "Jun 25, 2020",
        rating: 5
      },
      {
        name: "Margaret Dixon",
        title: "The CV builder enabled me to produce a...",
        content: "...more than satisfactory document. I have limited IT skills and even I managed to use it. Thanks.",
        date: "Mar 20, 2020",
        rating: 5
      }
    ];

    testimonialData.forEach(testimonial => {
      const id = randomUUID();
      this.testimonials.set(id, { ...testimonial, id });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getTemplates(): Promise<Template[]> {
    return Array.from(this.templates.values());
  }

  async getTemplate(id: string): Promise<Template | undefined> {
    return this.templates.get(id);
  }

  async createTemplate(insertTemplate: InsertTemplate): Promise<Template> {
    const id = randomUUID();
    const template: Template = { 
      ...insertTemplate, 
      id,
      description: insertTemplate.description || null,
      gradient: insertTemplate.gradient || null,
      isPopular: insertTemplate.isPopular || null
    };
    this.templates.set(id, template);
    return template;
  }

  async getTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values());
  }

  async createTestimonial(insertTestimonial: InsertTestimonial): Promise<Testimonial> {
    const id = randomUUID();
    const testimonial: Testimonial = { 
      ...insertTestimonial, 
      id,
      rating: insertTestimonial.rating || null
    };
    this.testimonials.set(id, testimonial);
    return testimonial;
  }

  async getCVs(userId?: string): Promise<CV[]> {
    const allCVs = Array.from(this.cvs.values());
    if (userId) {
      return allCVs.filter(cv => cv.userId === userId);
    }
    return allCVs;
  }

  async getCV(id: string): Promise<CV | undefined> {
    return this.cvs.get(id);
  }

  async createCV(insertCV: InsertCV): Promise<CV> {
    const id = randomUUID();
    const now = new Date();
    const cv: CV = { 
      ...insertCV, 
      id,
      userId: insertCV.userId || null,
      templateId: insertCV.templateId || null,
      createdAt: now,
      updatedAt: now
    };
    this.cvs.set(id, cv);
    return cv;
  }

  async updateCV(id: string, updateData: Partial<InsertCV>): Promise<CV | undefined> {
    const existingCV = this.cvs.get(id);
    if (!existingCV) return undefined;
    
    const updatedCV: CV = {
      ...existingCV,
      ...updateData,
      updatedAt: new Date()
    };
    this.cvs.set(id, updatedCV);
    return updatedCV;
  }
}

export const storage = new MemStorage();
