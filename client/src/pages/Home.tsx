/**
 * Home Page - Property Rental Management System Backend API Documentation
 * Design: Technical Minimalism with Precision
 * - Deep slate background (#0F172A) with cyan accents (#06B6D4)
 * - Monospaced typography for technical authority
 * - Swiss-style grid-based layout
 * - Functional whitespace and clear information hierarchy
 */

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChevronDown, Code2, Database, Shield, Zap, GitBranch, Lock } from 'lucide-react';

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const toggleSection = (id: string) => {
    setExpandedSection(expandedSection === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <Code2 className="h-6 w-6 text-accent" />
            <h1 className="text-lg font-bold tracking-tight">PRMS API</h1>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#architecture" className="text-sm hover:text-accent transition-colors">Architecture</a>
            <a href="#features" className="text-sm hover:text-accent transition-colors">Features</a>
            <a href="/schemas" className="text-sm hover:text-accent transition-colors">Schemas</a>
            <a href="/api-docs" className="text-sm hover:text-accent transition-colors">API Docs</a>
            <a href="#tech-stack" className="text-sm hover:text-accent transition-colors">Tech Stack</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663642054344/dzMYt28tqEwwvtm5LpiSFZ/hero-background-7496nMDEcg7KA5gUZ2JE8o.webp')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative container py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-block mb-4 px-3 py-1 border border-accent/50 rounded text-xs font-mono text-accent">
              BACKEND API DOCUMENTATION
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
              Property Rental<br />Management System
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl leading-relaxed">
              Production-ready backend API built with Node.js, Express.js, and MongoDB. Comprehensive documentation of a scalable SaaS platform for property rental management with role-based access control, multi-unit support, and advanced payment processing.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#schemas">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  View Schemas
                </Button>
              </a>
              <a href="/api-docs">
                <Button variant="outline" className="border-border hover:bg-card">
                  API Documentation
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Overview Section */}
      <section id="architecture" className="border-b border-border py-20">
        <div className="container">
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4">System Architecture</h2>
            <p className="text-muted-foreground max-w-2xl">
              Three-layer architecture with clear separation of concerns: API Layer for request handling, Service Layer for business logic, and Data Layer for persistence.
            </p>
          </div>
          <div className="rounded-lg border border-border overflow-hidden">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663642054344/dzMYt28tqEwwvtm5LpiSFZ/architecture-diagram-visual-ZCAZW3vX4dV63Svme6jQoP.webp"
              alt="System Architecture"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <section id="features" className="border-b border-border py-20">
        <div className="container">
          <h2 className="text-3xl font-bold mb-12">Core Features</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Authentication & Authorization */}
            <Card className="bg-card border-border p-6">
              <div className="flex items-start gap-4 mb-4">
                <Shield className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold mb-2">Authentication & Authorization</h3>
                  <p className="text-sm text-muted-foreground">
                    JWT-based authentication with bcrypt password hashing, refresh token system, email verification, and role-based access control for four distinct user roles.
                  </p>
                </div>
              </div>
            </Card>

            {/* Property Management */}
            <Card className="bg-card border-border p-6">
              <div className="flex items-start gap-4 mb-4">
                <Database className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold mb-2">Property Management</h3>
                  <p className="text-sm text-muted-foreground">
                    Create, edit, and manage properties with multiple images, amenities, pricing, availability, geolocation, and property-specific rules.
                  </p>
                </div>
              </div>
            </Card>

            {/* Lease Management */}
            <Card className="bg-card border-border p-6">
              <div className="flex items-start gap-4 mb-4">
                <GitBranch className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold mb-2">Lease Management</h3>
                  <p className="text-sm text-muted-foreground">
                    Complete lease lifecycle management including creation, approval, renewal, termination, and security deposit tracking.
                  </p>
                </div>
              </div>
            </Card>

            {/* Payment Processing */}
            <Card className="bg-card border-border p-6">
              <div className="flex items-start gap-4 mb-4">
                <Zap className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold mb-2">Payment System</h3>
                  <p className="text-sm text-muted-foreground">
                    Rent payment tracking, invoice generation, late payment penalties, and support for multiple payment methods including Stripe, Paystack, and Flutterwave.
                  </p>
                </div>
              </div>
            </Card>

            {/* Maintenance Requests */}
            <Card className="bg-card border-border p-6">
              <div className="flex items-start gap-4 mb-4">
                <Lock className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold mb-2">Maintenance Requests</h3>
                  <p className="text-sm text-muted-foreground">
                    Tenant-initiated maintenance request submission with image uploads, urgency levels, and status tracking with technician assignment.
                  </p>
                </div>
              </div>
            </Card>

            {/* Notifications & Analytics */}
            <Card className="bg-card border-border p-6">
              <div className="flex items-start gap-4 mb-4">
                <Code2 className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold mb-2">Notifications & Analytics</h3>
                  <p className="text-sm text-muted-foreground">
                    Email, SMS, and in-app notifications with comprehensive admin analytics including occupancy rates, revenue reports, and performance metrics.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Database Schema Section */}
      <section id="schemas" className="border-b border-border py-20">
        <div className="container">
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4">MongoDB Schema Design</h2>
            <p className="text-muted-foreground max-w-2xl">
              Optimized document structure with proper indexing, references, and relationships. Includes soft deletes, timestamps, and data normalization for scalability.
            </p>
          </div>
          <div className="rounded-lg border border-border overflow-hidden">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663642054344/dzMYt28tqEwwvtm5LpiSFZ/database-schema-visual-fyzUpDbb69eJx2Sh6gsFig.webp"
              alt="MongoDB Schema"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* API Endpoints Section */}
      <section id="endpoints" className="border-b border-border py-20">
        <div className="container">
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4">RESTful API Endpoints</h2>
            <p className="text-muted-foreground max-w-2xl">
              Comprehensive REST API with versioning, pagination, filtering, and sorting. All endpoints include proper authentication and authorization checks.
            </p>
          </div>
          <div className="rounded-lg border border-border overflow-hidden">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663642054344/dzMYt28tqEwwvtm5LpiSFZ/api-endpoints-visual-d9uxmYq7swex9QAcVfpsxa.webp"
              alt="API Endpoints"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="tech-stack" className="border-b border-border py-20">
        <div className="container">
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4">Technology Stack</h2>
            <p className="text-muted-foreground max-w-2xl">
              Built with industry-leading technologies for scalability, security, and maintainability. Production-ready with Docker support and CI/CD integration.
            </p>
          </div>
          <div className="rounded-lg border border-border overflow-hidden">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663642054344/dzMYt28tqEwwvtm5LpiSFZ/tech-stack-visual-gcJFDJFibVQtua6CFNRJBw.webp"
              alt="Technology Stack"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Technical Requirements Section */}
      <section className="border-b border-border py-20">
        <div className="container">
          <h2 className="text-3xl font-bold mb-12">Technical Requirements</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <h3 className="font-bold text-accent">Security</h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Helmet security headers</li>
                <li>• CORS configuration</li>
                <li>• Rate limiting</li>
                <li>• Input validation with Zod</li>
                <li>• JWT token management</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-bold text-accent">Performance</h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Request compression</li>
                <li>• Redis caching structure</li>
                <li>• Database indexing</li>
                <li>• Query optimization</li>
                <li>• Pagination & filtering</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-bold text-accent">Operations</h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Winston/Morgan logging</li>
                <li>• Audit trail tracking</li>
                <li>• Docker containerization</li>
                <li>• Environment configuration</li>
                <li>• Health check endpoints</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* User Roles Section */}
      <section className="border-b border-border py-20">
        <div className="container">
          <h2 className="text-3xl font-bold mb-12">User Roles & Permissions</h2>
          <div className="space-y-4">
            {[
              {
                id: 'admin',
                role: 'Admin',
                description: 'Full system control',
                permissions: ['Manage all users', 'System configuration', 'Analytics & reports', 'Audit logs', 'Payment management']
              },
              {
                id: 'owner',
                role: 'Property Owner / Landlord',
                description: 'Property and tenant management',
                permissions: ['Create & manage properties', 'Manage leases', 'View payments', 'Tenant communication', 'Maintenance oversight']
              },
              {
                id: 'manager',
                role: 'Property Manager',
                description: 'Day-to-day operations',
                permissions: ['Manage properties', 'Tenant coordination', 'Maintenance requests', 'Payment tracking', 'Reports']
              },
              {
                id: 'tenant',
                role: 'Tenant',
                description: 'Rental management',
                permissions: ['View lease details', 'Submit payments', 'Maintenance requests', 'View documents', 'Communication']
              }
            ].map((item) => (
              <div key={item.id} className="border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleSection(item.id)}
                  className="w-full flex items-center justify-between p-6 hover:bg-card/50 transition-colors"
                >
                  <div className="text-left">
                    <h3 className="font-bold text-lg mb-1">{item.role}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-accent transition-transform ${
                      expandedSection === item.id ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expandedSection === item.id && (
                  <div className="px-6 pb-6 border-t border-border bg-card/30">
                    <ul className="grid md:grid-cols-2 gap-3">
                      {item.permissions.map((perm, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                          {perm}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables Section */}
      <section className="py-20">
        <div className="container">
          <h2 className="text-3xl font-bold mb-12">Deliverables</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              'Full backend architecture',
              'MongoDB schema designs',
              'Mongoose models & validation',
              'Controllers & services',
              'Authentication middleware',
              'RESTful API routes',
              'Swagger/OpenAPI documentation',
              'Postman collection',
              'Docker configuration',
              'Environment setup guide',
              'Seed scripts & migrations',
              'Unit & integration tests',
              'Security best practices',
              'Performance optimization guide',
              'CI/CD pipeline setup',
              'Production deployment guide'
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 border border-border rounded-lg hover:bg-card/50 transition-colors">
                <Code2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-card/30">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-sm text-muted-foreground">
                Property Rental Management System Backend API Documentation
              </p>
              <p className="text-xs text-muted-foreground/60 mt-2">
                Built with Node.js, Express.js, MongoDB, and modern best practices
              </p>
            </div>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                GitHub
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                Documentation
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
