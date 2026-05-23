/**
 * Schemas Documentation Page
 * Design: Technical Minimalism with Precision
 * Displays MongoDB schema designs and field definitions
 */

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { ChevronDown, Copy, Check } from 'lucide-react';

interface SchemaField {
  name: string;
  type: string;
  required: boolean;
  description: string;
  example?: string;
}

interface Schema {
  id: string;
  name: string;
  description: string;
  fields: SchemaField[];
  indexes: string[];
  example: string;
}

const schemas: Schema[] = [
  {
    id: 'users',
    name: 'Users',
    description: 'User account information and authentication details',
    fields: [
      { name: '_id', type: 'ObjectId', required: true, description: 'Unique user identifier' },
      { name: 'email', type: 'String', required: true, description: 'User email address (unique)' },
      { name: 'passwordHash', type: 'String', required: true, description: 'Bcrypt hashed password' },
      { name: 'name', type: 'String', required: true, description: 'Full name' },
      { name: 'phone', type: 'String', required: false, description: 'Phone number' },
      { name: 'role', type: 'String (enum)', required: true, description: 'User role: admin, owner, manager, tenant' },
      { name: 'profileImage', type: 'String', required: false, description: 'URL to profile image' },
      { name: 'address', type: 'Object', required: false, description: 'Address details' },
      { name: 'isVerified', type: 'Boolean', required: true, description: 'Email verification status' },
      { name: 'isActive', type: 'Boolean', required: true, description: 'Account active status' },
      { name: 'lastLogin', type: 'Date', required: false, description: 'Last login timestamp' },
      { name: 'notificationPreferences', type: 'Object', required: true, description: 'Notification settings' },
      { name: 'createdAt', type: 'Date', required: true, description: 'Account creation timestamp' },
      { name: 'updatedAt', type: 'Date', required: true, description: 'Last update timestamp' },
      { name: 'deletedAt', type: 'Date', required: false, description: 'Soft delete timestamp' }
    ],
    indexes: ['email (unique)', 'role', 'createdAt', 'deletedAt'],
    example: JSON.stringify({
      _id: '507f1f77bcf86cd799439011',
      email: 'john.doe@example.com',
      name: 'John Doe',
      phone: '+1234567890',
      role: 'tenant',
      isVerified: true,
      isActive: true,
      lastLogin: '2026-05-23T10:00:00Z',
      createdAt: '2026-01-15T08:00:00Z',
      updatedAt: '2026-05-23T10:00:00Z'
    }, null, 2)
  },
  {
    id: 'properties',
    name: 'Properties',
    description: 'Property listings with details, amenities, and availability',
    fields: [
      { name: '_id', type: 'ObjectId', required: true, description: 'Unique property identifier' },
      { name: 'ownerId', type: 'ObjectId (ref: Users)', required: true, description: 'Property owner reference' },
      { name: 'managerId', type: 'ObjectId (ref: Users)', required: false, description: 'Property manager reference' },
      { name: 'title', type: 'String', required: true, description: 'Property title' },
      { name: 'description', type: 'String', required: true, description: 'Detailed description' },
      { name: 'type', type: 'String (enum)', required: true, description: 'apartment, house, condo, etc.' },
      { name: 'address', type: 'String', required: true, description: 'Street address' },
      { name: 'city', type: 'String', required: true, description: 'City name' },
      { name: 'state', type: 'String', required: true, description: 'State/Province' },
      { name: 'country', type: 'String', required: true, description: 'Country' },
      { name: 'coordinates', type: 'GeoJSON Point', required: false, description: 'Latitude/Longitude' },
      { name: 'rentAmount', type: 'Number', required: true, description: 'Monthly rent in cents' },
      { name: 'securityDeposit', type: 'Number', required: true, description: 'Security deposit amount' },
      { name: 'bedrooms', type: 'Number', required: true, description: 'Number of bedrooms' },
      { name: 'bathrooms', type: 'Number', required: true, description: 'Number of bathrooms' },
      { name: 'squareFeet', type: 'Number', required: true, description: 'Property size in sq ft' },
      { name: 'amenities', type: 'Array[String]', required: true, description: 'List of amenities' },
      { name: 'images', type: 'Array[String]', required: true, description: 'URLs to property images' },
      { name: 'status', type: 'String (enum)', required: true, description: 'active, inactive, rented' },
      { name: 'createdAt', type: 'Date', required: true, description: 'Creation timestamp' },
      { name: 'updatedAt', type: 'Date', required: true, description: 'Last update timestamp' }
    ],
    indexes: ['ownerId', 'city', 'status', 'coordinates (2dsphere)', 'createdAt'],
    example: JSON.stringify({
      _id: '507f1f77bcf86cd799439012',
      ownerId: '507f1f77bcf86cd799439011',
      title: 'Modern 2BR Downtown Apartment',
      type: 'apartment',
      address: '123 Main St',
      city: 'New York',
      state: 'NY',
      country: 'USA',
      rentAmount: 250000,
      securityDeposit: 500000,
      bedrooms: 2,
      bathrooms: 1,
      squareFeet: 1200,
      amenities: ['WiFi', 'Parking', 'Gym', 'Doorman'],
      status: 'active',
      createdAt: '2026-01-15T08:00:00Z'
    }, null, 2)
  },
  {
    id: 'leases',
    name: 'Leases',
    description: 'Lease agreements between properties and tenants',
    fields: [
      { name: '_id', type: 'ObjectId', required: true, description: 'Unique lease identifier' },
      { name: 'propertyId', type: 'ObjectId (ref: Properties)', required: true, description: 'Property reference' },
      { name: 'tenantId', type: 'ObjectId (ref: Users)', required: true, description: 'Tenant reference' },
      { name: 'startDate', type: 'Date', required: true, description: 'Lease start date' },
      { name: 'endDate', type: 'Date', required: true, description: 'Lease end date' },
      { name: 'rentAmount', type: 'Number', required: true, description: 'Monthly rent in cents' },
      { name: 'securityDeposit', type: 'Number', required: true, description: 'Security deposit amount' },
      { name: 'status', type: 'String (enum)', required: true, description: 'pending, active, expired, terminated' },
      { name: 'terms', type: 'String', required: true, description: 'Lease terms and conditions' },
      { name: 'documents', type: 'Array[String]', required: false, description: 'URLs to lease documents' },
      { name: 'createdAt', type: 'Date', required: true, description: 'Creation timestamp' },
      { name: 'updatedAt', type: 'Date', required: true, description: 'Last update timestamp' }
    ],
    indexes: ['propertyId', 'tenantId', 'status', 'startDate', 'endDate'],
    example: JSON.stringify({
      _id: '507f1f77bcf86cd799439013',
      propertyId: '507f1f77bcf86cd799439012',
      tenantId: '507f1f77bcf86cd799439014',
      startDate: '2026-06-01',
      endDate: '2027-05-31',
      rentAmount: 250000,
      securityDeposit: 500000,
      status: 'active',
      createdAt: '2026-05-23T08:00:00Z'
    }, null, 2)
  },
  {
    id: 'payments',
    name: 'Payments',
    description: 'Payment records and transaction history',
    fields: [
      { name: '_id', type: 'ObjectId', required: true, description: 'Unique payment identifier' },
      { name: 'leaseId', type: 'ObjectId (ref: Leases)', required: true, description: 'Lease reference' },
      { name: 'tenantId', type: 'ObjectId (ref: Users)', required: true, description: 'Tenant reference' },
      { name: 'amount', type: 'Number', required: true, description: 'Payment amount in cents' },
      { name: 'dueDate', type: 'Date', required: true, description: 'Payment due date' },
      { name: 'paidDate', type: 'Date', required: false, description: 'Actual payment date' },
      { name: 'status', type: 'String (enum)', required: true, description: 'pending, completed, late, failed' },
      { name: 'paymentMethod', type: 'String', required: true, description: 'stripe, paystack, flutterwave, etc.' },
      { name: 'transactionId', type: 'String', required: false, description: 'External transaction ID' },
      { name: 'invoiceNumber', type: 'String', required: true, description: 'Invoice reference number' },
      { name: 'latePenalty', type: 'Number', required: false, description: 'Late payment penalty in cents' },
      { name: 'createdAt', type: 'Date', required: true, description: 'Creation timestamp' },
      { name: 'updatedAt', type: 'Date', required: true, description: 'Last update timestamp' }
    ],
    indexes: ['leaseId', 'tenantId', 'status', 'dueDate', 'paidDate'],
    example: JSON.stringify({
      _id: '507f1f77bcf86cd799439015',
      leaseId: '507f1f77bcf86cd799439013',
      tenantId: '507f1f77bcf86cd799439014',
      amount: 250000,
      dueDate: '2026-06-01',
      paidDate: '2026-05-31',
      status: 'completed',
      paymentMethod: 'stripe',
      transactionId: 'txn_1234567890',
      invoiceNumber: 'INV-2026-001',
      createdAt: '2026-05-31T14:00:00Z'
    }, null, 2)
  },
  {
    id: 'maintenance',
    name: 'MaintenanceRequests',
    description: 'Maintenance and repair requests from tenants',
    fields: [
      { name: '_id', type: 'ObjectId', required: true, description: 'Unique request identifier' },
      { name: 'propertyId', type: 'ObjectId (ref: Properties)', required: true, description: 'Property reference' },
      { name: 'tenantId', type: 'ObjectId (ref: Users)', required: true, description: 'Tenant reference' },
      { name: 'leaseId', type: 'ObjectId (ref: Leases)', required: true, description: 'Lease reference' },
      { name: 'title', type: 'String', required: true, description: 'Request title' },
      { name: 'description', type: 'String', required: true, description: 'Detailed description' },
      { name: 'category', type: 'String (enum)', required: true, description: 'plumbing, electrical, appliance, etc.' },
      { name: 'priority', type: 'String (enum)', required: true, description: 'low, medium, high, urgent' },
      { name: 'images', type: 'Array[String]', required: false, description: 'URLs to issue images' },
      { name: 'status', type: 'String (enum)', required: true, description: 'open, assigned, in_progress, completed' },
      { name: 'assignedTo', type: 'ObjectId (ref: Users)', required: false, description: 'Assigned technician' },
      { name: 'estimatedCost', type: 'Number', required: false, description: 'Estimated repair cost' },
      { name: 'completedAt', type: 'Date', required: false, description: 'Completion timestamp' },
      { name: 'createdAt', type: 'Date', required: true, description: 'Creation timestamp' },
      { name: 'updatedAt', type: 'Date', required: true, description: 'Last update timestamp' }
    ],
    indexes: ['propertyId', 'tenantId', 'status', 'priority', 'createdAt'],
    example: JSON.stringify({
      _id: '507f1f77bcf86cd799439016',
      propertyId: '507f1f77bcf86cd799439012',
      tenantId: '507f1f77bcf86cd799439014',
      leaseId: '507f1f77bcf86cd799439013',
      title: 'Leaky faucet in bathroom',
      description: 'Water dripping from bathroom sink faucet',
      category: 'plumbing',
      priority: 'medium',
      status: 'assigned',
      createdAt: '2026-05-23T10:00:00Z'
    }, null, 2)
  }
];

export default function Schemas() {
  const [expandedSchema, setExpandedSchema] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const toggleSchema = (id: string) => {
    setExpandedSchema(expandedSchema === id ? null : id);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="container flex items-center justify-between py-4">
          <a href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <span className="text-lg font-bold tracking-tight">← Back</span>
          </a>
          <h1 className="text-lg font-bold tracking-tight">Schema Documentation</h1>
          <div className="w-20" />
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">MongoDB Schemas</h1>
          <p className="text-muted-foreground max-w-2xl">
            Complete MongoDB schema definitions with field descriptions, data types, and indexing strategies for optimal performance.
          </p>
        </div>

        {/* Schemas */}
        <div className="space-y-6">
          {schemas.map((schema) => (
            <div key={schema.id} className="border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => toggleSchema(schema.id)}
                className="w-full flex items-center justify-between p-6 hover:bg-card/50 transition-colors"
              >
                <div className="text-left">
                  <h2 className="text-xl font-bold mb-1">{schema.name}</h2>
                  <p className="text-sm text-muted-foreground">{schema.description}</p>
                </div>
                <ChevronDown
                  className={`h-5 w-5 text-accent transition-transform flex-shrink-0 ${
                    expandedSchema === schema.id ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {expandedSchema === schema.id && (
                <div className="px-6 pb-6 border-t border-border bg-card/30 space-y-6">
                  {/* Fields Table */}
                  <div>
                    <h3 className="text-sm font-bold mb-4">Fields</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-2 px-3 text-accent font-bold">Field</th>
                            <th className="text-left py-2 px-3 text-accent font-bold">Type</th>
                            <th className="text-left py-2 px-3 text-accent font-bold">Required</th>
                            <th className="text-left py-2 px-3 text-accent font-bold">Description</th>
                          </tr>
                        </thead>
                        <tbody>
                          {schema.fields.map((field) => (
                            <tr key={field.name} className="border-b border-border/50 hover:bg-background/50">
                              <td className="py-2 px-3 font-mono text-accent">{field.name}</td>
                              <td className="py-2 px-3 font-mono text-muted-foreground">{field.type}</td>
                              <td className="py-2 px-3">
                                <span className={field.required ? 'text-green-400' : 'text-muted-foreground'}>
                                  {field.required ? '✓' : '○'}
                                </span>
                              </td>
                              <td className="py-2 px-3 text-muted-foreground">{field.description}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Indexes */}
                  <div>
                    <h3 className="text-sm font-bold mb-2">Indexes</h3>
                    <div className="flex flex-wrap gap-2">
                      {schema.indexes.map((index) => (
                        <span key={index} className="px-3 py-1 bg-background border border-border rounded text-xs font-mono text-muted-foreground">
                          {index}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Example */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-bold">Example Document</h3>
                      <button
                        onClick={() => copyToClipboard(schema.example, schema.id)}
                        className="flex items-center gap-1 text-xs text-accent hover:text-accent/80 transition-colors"
                      >
                        {copiedCode === schema.id ? (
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
                      <code className="text-muted-foreground">{schema.example}</code>
                    </pre>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Best Practices */}
        <div className="mt-16 border-t border-border pt-12 pb-12">
          <h2 className="text-2xl font-bold mb-6">Schema Best Practices</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-card border-border p-6">
              <h3 className="font-bold mb-3 text-accent">Indexing Strategy</h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Create indexes on frequently queried fields</li>
                <li>• Use compound indexes for multi-field queries</li>
                <li>• Implement geospatial indexes for location-based queries</li>
                <li>• Monitor index performance and adjust as needed</li>
              </ul>
            </Card>
            <Card className="bg-card border-border p-6">
              <h3 className="font-bold mb-3 text-accent">Data Normalization</h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Use references for one-to-many relationships</li>
                <li>• Embed documents for frequently accessed data</li>
                <li>• Avoid deep nesting to maintain query performance</li>
                <li>• Use soft deletes for data retention compliance</li>
              </ul>
            </Card>
            <Card className="bg-card border-border p-6">
              <h3 className="font-bold mb-3 text-accent">Validation</h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Enforce schema validation at the database level</li>
                <li>• Use Mongoose schema validation in application</li>
                <li>• Validate enum values and data types</li>
                <li>• Implement custom validators for business logic</li>
              </ul>
            </Card>
            <Card className="bg-card border-border p-6">
              <h3 className="font-bold mb-3 text-accent">Performance</h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Use projection to limit returned fields</li>
                <li>• Implement pagination for large result sets</li>
                <li>• Cache frequently accessed data with Redis</li>
                <li>• Monitor query performance with explain()</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
