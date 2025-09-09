# Overview

This is a CV/Resume builder web application called "LiveCareer" that allows users to create professional CVs using various templates. The application provides a modern, responsive interface with template selection, CV editing capabilities, and testimonials. It's built as a full-stack application with a React frontend and Express backend, featuring real-time data management and a clean, professional design system.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React with TypeScript**: Modern React application using TypeScript for type safety
- **Vite Build System**: Fast development server and optimized production builds
- **Wouter Router**: Lightweight client-side routing for navigation between pages
- **TanStack Query**: Data fetching, caching, and synchronization with the backend
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Shadcn/ui Components**: Pre-built, accessible UI components based on Radix UI primitives

## Backend Architecture
- **Express.js Server**: RESTful API server handling HTTP requests
- **TypeScript**: Type-safe server-side development
- **In-Memory Storage**: Simple storage implementation using Maps for templates, testimonials, and CVs
- **Modular Route Structure**: Organized API endpoints for templates, testimonials, and CV management
- **Error Handling**: Centralized error handling middleware for consistent API responses

## Database Design
- **Drizzle ORM**: Type-safe database operations with PostgreSQL dialect
- **Schema Definition**: Structured tables for users, templates, testimonials, and CVs
- **Relationships**: Foreign key relationships between users, templates, and CVs
- **Migration Support**: Database schema versioning and migration capabilities

## Key Features
- **Template System**: Multiple CV templates with categories (Professional, Creative, Executive, etc.)
- **CV Builder**: Interactive form-based CV creation and editing interface
- **Testimonial Management**: User reviews and ratings display
- **Responsive Design**: Mobile-first design approach with adaptive layouts
- **Type Safety**: End-to-end TypeScript implementation for data consistency

## Development Tools
- **Hot Module Replacement**: Fast development feedback with Vite HMR
- **Replit Integration**: Development environment optimizations for Replit platform
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer
- **Path Aliases**: Organized import structure with @ aliases for cleaner code

# External Dependencies

## Core Framework Dependencies
- **React & React DOM**: Frontend framework for building user interfaces
- **Express.js**: Web application framework for Node.js backend
- **TypeScript**: Static type checking for JavaScript

## Database & ORM
- **Drizzle ORM**: Type-safe ORM for database operations
- **@neondatabase/serverless**: Serverless PostgreSQL database client
- **connect-pg-simple**: PostgreSQL session store for Express

## UI & Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Primitive components for accessible UI elements
- **Lucide React**: Icon library for React applications
- **Class Variance Authority**: Utility for creating component variants

## Data Management
- **TanStack React Query**: Data fetching and state management
- **React Hook Form**: Form state management and validation
- **Zod**: Schema validation and type inference
- **Date-fns**: Date utility library

## Development Tools
- **Vite**: Build tool and development server
- **ESBuild**: Fast JavaScript bundler for production
- **Wouter**: Lightweight router for React applications
- **TSX**: TypeScript execution engine for development

## Validation & Forms
- **@hookform/resolvers**: Validation resolvers for React Hook Form
- **Drizzle-Zod**: Integration between Drizzle ORM and Zod validation