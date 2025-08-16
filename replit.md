# Overview

This is a team sentiment monitoring dashboard that analyzes Slack conversations to track team morale, identify burnout risks, and provide actionable insights. The application integrates with Slack channels to perform real-time sentiment analysis on messages, generates burnout alerts for at-risk team members, and presents comprehensive analytics through an interactive dashboard.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React with TypeScript**: Single-page application built with React and TypeScript for type safety
- **Vite Build System**: Modern build tool providing fast development server and optimized production builds
- **TailwindCSS Styling**: Utility-first CSS framework with custom design system including sentiment-specific color schemes
- **Shadcn/UI Components**: Pre-built accessible UI components with consistent theming
- **Wouter Routing**: Lightweight client-side routing library for navigation
- **React Query**: Data fetching and state management with caching and synchronization
- **Dark Theme Support**: Built-in theme provider with persistent theme selection

## Backend Architecture
- **Express.js Server**: RESTful API server handling all business logic and external integrations
- **WebSocket Support**: Real-time updates using WebSocket connections for live dashboard updates
- **In-Memory Storage**: Development-friendly storage implementation that can be easily swapped for database persistence
- **Modular Service Layer**: Separate services for sentiment analysis, Slack integration, and data processing

## Data Storage Design
- **Drizzle ORM**: Type-safe SQL query builder configured for PostgreSQL
- **Relational Schema**: Well-structured database schema with proper foreign key relationships
- **Key Entities**: 
  - Teams for organizational structure
  - Slack channels for monitoring specific conversations
  - Sentiment records for historical analysis
  - Burnout alerts for risk management
  - Insights for actionable recommendations

## Authentication & Security
- **Session-based Authentication**: Uses PostgreSQL session store for persistent login sessions
- **Environment Configuration**: Secure handling of API keys and database credentials through environment variables
- **CORS Protection**: Configured for cross-origin request security

## Real-time Features
- **WebSocket Integration**: Bidirectional communication for live dashboard updates
- **Event Broadcasting**: Server broadcasts data changes to all connected clients
- **Automatic Reconnection**: Client-side WebSocket management with error handling

## Analytics & AI Features
- **VADER Sentiment Analysis**: Custom implementation of sentiment analysis algorithm
- **Emoji Processing**: Recognition and scoring of emoji sentiment in messages
- **Burnout Detection**: Keyword-based risk assessment using predefined patterns
- **Trend Analysis**: Historical data processing for sentiment trends and patterns

## External Integrations
- **Slack Web API**: Complete integration for channel monitoring and message retrieval
- **Neon Database**: Serverless PostgreSQL database for production deployment
- **Replit Environment**: Optimized for Replit development with appropriate plugins and configurations

# External Dependencies

## Core Technologies
- **Node.js Runtime**: JavaScript runtime environment for server execution
- **Express.js Framework**: Web application framework for API development
- **React**: Frontend UI library for building interactive user interfaces
- **TypeScript**: Type-safe JavaScript superset for better development experience

## Database & ORM
- **PostgreSQL**: Primary database for persistent data storage
- **Drizzle ORM**: Type-safe ORM for database operations and migrations
- **Neon Database**: Serverless PostgreSQL hosting service

## UI & Styling
- **TailwindCSS**: Utility-first CSS framework for styling
- **Radix UI**: Accessible component primitives for complex UI elements
- **Lucide Icons**: Icon library for consistent visual elements

## Data Management
- **React Query (TanStack Query)**: Data fetching and caching library
- **React Hook Form**: Form handling with validation support
- **Zod**: Schema validation for type-safe data processing

## Slack Integration
- **Slack Web API**: Official Slack SDK for channel and message access
- **WebSocket**: Real-time communication protocol for live updates

## Development Tools
- **Vite**: Build tool and development server
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing and optimization

## Session Management
- **Connect-PG-Simple**: PostgreSQL session store for Express sessions
- **Express Session**: Session management middleware