/**
 * API Documentation Page
 * Design: Technical Minimalism with Precision
 * Displays comprehensive API endpoint documentation with request/response examples
 */

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChevronDown, Copy, Check } from 'lucide-react';

interface ApiEndpoint {
  id: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  description: string;
  authentication: boolean;
  requestBody?: string;
  responseExample: string;
  statusCode: number;
}

const endpoints: ApiEndpoint[] = [
  {
    id: 'auth-login',
    method: 'POST',
    path: '/api/v1/auth/login',
    description: 'User login with email and password',
    authentication: false,
    requestBody: JSON.stringify({
      email: 'user@example.com',
      password: 'securePassword123'
    }, null, 2),
    responseExample: JSON.stringify({
      success: true,
      data: {
        user: {
          id: '507f1f77bcf86cd799439011',
          email: 'user@example.com',
          role: 'tenant',
          name: 'John Doe'
        },
        accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        refreshToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
      }
    }, null, 2),
    statusCode: 200
  },
  {
    id: 'properties-list',
    method: 'GET',
    path: '/api/v1/properties',
    description: 'Retrieve list of all properties with pagination',
    authentication: true,
    responseExample: JSON.stringify({
      success: true,
      data: {
        properties: [
          {
            id: '507f1f77bcf86cd799439011',
            title: 'Modern 2BR Apartment',
            address: '123 Main St',
            city: 'New York',
            rentAmount: 2500,
            bedrooms: 2,
            bathrooms: 1,
            status: 'active'
          }
        ],
        pagination: {
          page: 1,
          limit: 10,
          total: 45
        }
      }
    }, null, 2),
    statusCode: 200
  },
  {
    id: 'properties-create',
    method: 'POST',
    path: '/api/v1/properties',
    description: 'Create a new property listing',
    authentication: true,
    requestBody: JSON.stringify({
      title: 'Modern 2BR Apartment',
      description: 'Beautiful apartment in downtown',
      address: '123 Main St',
      city: 'New York',
      state: 'NY',
      rentAmount: 2500,
      bedrooms: 2,
      bathrooms: 1,
      squareFeet: 1200,
      amenities: ['WiFi', 'Parking', 'Gym']
    }, null, 2),
    responseExample: JSON.stringify({
      success: true,
      data: {
        id: '507f1f77bcf86cd799439011',
        title: 'Modern 2BR Apartment',
        address: '123 Main St',
        city: 'New York',
        rentAmount: 2500,
        status: 'active',
        createdAt: '2026-05-23T12:00:00Z'
      }
    }, null, 2),
    statusCode: 201
  },
  {
    id: 'leases-create',
    method: 'POST',
    path: '/api/v1/leases',
    description: 'Create a new lease agreement',
    authentication: true,
    requestBody: JSON.stringify({
      propertyId: '507f1f77bcf86cd799439011',
      tenantId: '507f1f77bcf86cd799439012',
      startDate: '2026-06-01',
      endDate: '2027-05-31',
      rentAmount: 2500,
      securityDeposit: 5000,
      terms: 'Standard lease terms apply'
    }, null, 2),
    responseExample: JSON.stringify({
      success: true,
      data: {
        id: '507f1f77bcf86cd799439013',
        propertyId: '507f1f77bcf86cd799439011',
        tenantId: '507f1f77bcf86cd799439012',
        startDate: '2026-06-01',
        endDate: '2027-05-31',
        status: 'active',
        createdAt: '2026-05-23T12:00:00Z'
      }
    }, null, 2),
    statusCode: 201
  },
  {
    id: 'payments-record',
    method: 'POST',
    path: '/api/v1/payments',
    description: 'Record a rent payment',
    authentication: true,
    requestBody: JSON.stringify({
      leaseId: '507f1f77bcf86cd799439013',
      amount: 2500,
      paymentMethod: 'stripe',
      transactionId: 'txn_1234567890'
    }, null, 2),
    responseExample: JSON.stringify({
      success: true,
      data: {
        id: '507f1f77bcf86cd799439014',
        leaseId: '507f1f77bcf86cd799439013',
        amount: 2500,
        status: 'completed',
        paymentDate: '2026-05-23T12:00:00Z',
        nextDueDate: '2026-06-23'
      }
    }, null, 2),
    statusCode: 201
  },
  {
    id: 'maintenance-create',
    method: 'POST',
    path: '/api/v1/maintenance-requests',
    description: 'Submit a maintenance request',
    authentication: true,
    requestBody: JSON.stringify({
      propertyId: '507f1f77bcf86cd799439011',
      title: 'Leaky faucet in bathroom',
      description: 'Water dripping from bathroom sink',
      priority: 'medium',
      category: 'plumbing'
    }, null, 2),
    responseExample: JSON.stringify({
      success: true,
      data: {
        id: '507f1f77bcf86cd799439015',
        propertyId: '507f1f77bcf86cd799439011',
        title: 'Leaky faucet in bathroom',
        status: 'open',
        priority: 'medium',
        createdAt: '2026-05-23T12:00:00Z'
      }
    }, null, 2),
    statusCode: 201
  }
];

export default function ApiDocs() {
  const [expandedEndpoint, setExpandedEndpoint] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const toggleEndpoint = (id: string) => {
    setExpandedEndpoint(expandedEndpoint === id ? null : id);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const getMethodColor = (method: string) => {
    switch (method) {
      case 'GET':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'POST':
        return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'PUT':
        return 'bg-orange-500/20 text-orange-300 border-orange-500/30';
      case 'DELETE':
        return 'bg-red-500/20 text-red-300 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="container flex items-center justify-between py-4">
          <a href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <span className="text-lg font-bold tracking-tight">← Back</span>
          </a>
          <h1 className="text-lg font-bold tracking-tight">API Documentation</h1>
          <div className="w-20" />
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">RESTful API Reference</h1>
          <p className="text-muted-foreground max-w-2xl mb-4">
            Complete API documentation for the Property Rental Management System. All endpoints require authentication via JWT token in the Authorization header.
          </p>
          <div className="bg-card border border-border rounded-lg p-4 text-sm font-mono">
            <p className="text-muted-foreground">Authorization: Bearer &lt;access_token&gt;</p>
          </div>
        </div>

        {/* API Endpoints */}
        <div className="space-y-4">
          {endpoints.map((endpoint) => (
            <div key={endpoint.id} className="border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => toggleEndpoint(endpoint.id)}
                className="w-full flex items-center justify-between p-6 hover:bg-card/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className={`px-3 py-1 rounded text-xs font-bold border ${getMethodColor(endpoint.method)}`}>
                    {endpoint.method}
                  </span>
                  <div className="text-left">
                    <p className="font-mono text-sm">{endpoint.path}</p>
                    <p className="text-xs text-muted-foreground mt-1">{endpoint.description}</p>
                  </div>
                </div>
                <ChevronDown
                  className={`h-5 w-5 text-accent transition-transform flex-shrink-0 ${
                    expandedEndpoint === endpoint.id ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {expandedEndpoint === endpoint.id && (
                <div className="px-6 pb-6 border-t border-border bg-card/30 space-y-6">
                  {/* Authentication */}
                  <div>
                    <h4 className="text-sm font-bold mb-2">Authentication</h4>
                    <p className="text-xs text-muted-foreground">
                      {endpoint.authentication ? '✓ Required' : '✗ Not required'}
                    </p>
                  </div>

                  {/* Request Body */}
                  {endpoint.requestBody && (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-bold">Request Body</h4>
                        <button
                          onClick={() => copyToClipboard(endpoint.requestBody!, endpoint.id)}
                          className="flex items-center gap-1 text-xs text-accent hover:text-accent/80 transition-colors"
                        >
                          {copiedCode === endpoint.id ? (
                            <>
                              <Check className="h-3 w-3" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="bg-background border border-border rounded p-3 text-xs overflow-x-auto">
                        <code className="text-muted-foreground">{endpoint.requestBody}</code>
                      </pre>
                    </div>
                  )}

                  {/* Response Example */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-bold">Response ({endpoint.statusCode})</h4>
                      <button
                        onClick={() => copyToClipboard(endpoint.responseExample, `${endpoint.id}-response`)}
                        className="flex items-center gap-1 text-xs text-accent hover:text-accent/80 transition-colors"
                      >
                        {copiedCode === `${endpoint.id}-response` ? (
                          <>
                            <Check className="h-3 w-3" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="bg-background border border-border rounded p-3 text-xs overflow-x-auto">
                      <code className="text-muted-foreground">{endpoint.responseExample}</code>
                    </pre>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Error Handling Section */}
        <div className="mt-16 border-t border-border pt-12">
          <h2 className="text-2xl font-bold mb-6">Error Handling</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                code: 400,
                message: 'Bad Request',
                description: 'Invalid request parameters or malformed request body'
              },
              {
                code: 401,
                message: 'Unauthorized',
                description: 'Missing or invalid authentication token'
              },
              {
                code: 403,
                message: 'Forbidden',
                description: 'Authenticated user lacks required permissions'
              },
              {
                code: 404,
                message: 'Not Found',
                description: 'Requested resource does not exist'
              },
              {
                code: 409,
                message: 'Conflict',
                description: 'Request conflicts with existing data (e.g., duplicate email)'
              },
              {
                code: 500,
                message: 'Internal Server Error',
                description: 'Unexpected server error'
              }
            ].map((error) => (
              <Card key={error.code} className="bg-card border-border p-4">
                <div className="flex items-start gap-3">
                  <span className="px-2 py-1 bg-destructive/20 text-destructive text-xs font-bold rounded">
                    {error.code}
                  </span>
                  <div>
                    <h4 className="font-bold text-sm mb-1">{error.message}</h4>
                    <p className="text-xs text-muted-foreground">{error.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Rate Limiting */}
        <div className="mt-12 border-t border-border pt-12">
          <h2 className="text-2xl font-bold mb-6">Rate Limiting</h2>
          <Card className="bg-card border-border p-6">
            <div className="space-y-4">
              <p className="text-muted-foreground">
                API requests are rate-limited to prevent abuse. Rate limit information is included in response headers:
              </p>
              <pre className="bg-background border border-border rounded p-4 text-xs overflow-x-auto">
                <code className="text-muted-foreground">
{`X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1234567890`}
                </code>
              </pre>
              <p className="text-xs text-muted-foreground">
                Standard limits: 1000 requests per hour per API key. Contact support for higher limits.
              </p>
            </div>
          </Card>
        </div>

        {/* Pagination */}
        <div className="mt-12 border-t border-border pt-12 pb-12">
          <h2 className="text-2xl font-bold mb-6">Pagination</h2>
          <Card className="bg-card border-border p-6">
            <div className="space-y-4">
              <p className="text-muted-foreground">
                List endpoints support pagination using query parameters:
              </p>
              <pre className="bg-background border border-border rounded p-4 text-xs overflow-x-auto">
                <code className="text-muted-foreground">
{`GET /api/v1/properties?page=1&limit=10&sort=-createdAt&search=apartment`}
                </code>
              </pre>
              <div className="space-y-2 text-xs">
                <p><span className="text-accent font-mono">page</span> - Page number (default: 1)</p>
                <p><span className="text-accent font-mono">limit</span> - Items per page (default: 10, max: 100)</p>
                <p><span className="text-accent font-mono">sort</span> - Sort field (prefix with - for descending)</p>
                <p><span className="text-accent font-mono">search</span> - Full-text search query</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
