
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, BrainCircuit, Database, Layers, Server, Smartphone, Lock, GitBranch } from "lucide-react";

const ArchitectureCard = ({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) => (
    <Card className="text-center flex flex-col justify-start h-full">
        <CardHeader className="flex-grow-0">
            <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full mb-2 w-fit">{icon}</div>
            <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground flex-grow">
            {children}
        </CardContent>
    </Card>
);

export default function DocumentationPage() {
    return (
        <div>
            <PageHeader
                title="System Documentation & Architecture"
                description="A comprehensive guide to the Stacia TrustFlow application stack."
            />

            <Card className="mb-8">
                <CardHeader>
                    <CardTitle>Core Architecture Framework</CardTitle>
                    <CardDescription>An overview of the Stacia TrustFlow's layered architecture, powered by Firebase and Google Cloud.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-7 items-stretch gap-4 text-center">
                        <ArchitectureCard title="Frontend" icon={<Smartphone />}>
                            <p>Next.js & React</p>
                            <p>ShadCN UI</p>
                            <p>Tailwind CSS</p>
                        </ArchitectureCard>
                        <div className="flex items-center justify-center">
                           <ArrowRight className="mx-auto rotate-90 md:rotate-0" />
                        </div>
                        <ArchitectureCard title="Backend" icon={<Server />}>
                            <p>Firebase Functions</p>
                            <p>Genkit AI Flows</p>
                            <p>Cloud Pub/Sub</p>
                        </ArchitectureCard>
                         <div className="flex items-center justify-center">
                           <ArrowRight className="mx-auto rotate-90 md:rotate-0" />
                        </div>
                        <ArchitectureCard title="Data & AI" icon={<Database />}>
                            <p>Firestore</p>
                            <p>Vertex AI</p>
                            <p>Hyperledger (Ext.)</p>
                        </ArchitectureCard>
                         <div className="flex items-center justify-center">
                           <ArrowRight className="mx-auto rotate-90 md:rotate-0" />
                        </div>
                        <ArchitectureCard title="Security" icon={<Lock />}>
                            <p>Firebase Auth</p>
                            <p>WebAuthn</p>
                            <p>Firestore Rules</p>
                        </ArchitectureCard>
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Technical Stack</CardTitle>
                    </CardHeader>
                    <CardContent className="prose prose-sm dark:prose-invert max-w-none">
                        <p>The application is built on a modern, serverless stack designed for scalability and performance.</p>
                        <ul>
                            <li><strong>Framework:</strong> Next.js (App Router) for both frontend and server-side logic.</li>
                            <li><strong>Backend:</strong> Firebase Functions provide the serverless backend for custom APIs and microservices.</li>
                            <li><strong>AI Engine:</strong> Google Cloud's Vertex AI, integrated via Genkit, powers all intelligent features.</li>
                            <li><strong>Database:</strong> Firestore serves as the primary real-time, scalable NoSQL database.</li>
                            <li><strong>Authentication:</strong> Firebase Authentication handles user identity with support for OAuth and WebAuthn (biometrics).</li>
                            <li><strong>Styling:</strong> Tailwind CSS with ShadCN/UI for a utility-first component-based design system.</li>
                            <li><strong>CI/CD:</strong> GitHub Actions are used for automated deployments via the Firebase CLI.</li>
                        </ul>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Role-Based Access Control (RBAC)</CardTitle>
                    </CardHeader>
                    <CardContent className="prose prose-sm dark:prose-invert max-w-none">
                        <p>Security is enforced at multiple layers, with RBAC being central to the architecture.</p>
                        <ol>
                            <li><strong>Authentication:</strong> Users are authenticated via Firebase Auth, which generates a JWT.</li>
                            <li><strong>Custom Claims:</strong> Upon login or role change, a custom claim (e.g., `role: 'data_fiduciary'`) is embedded in the user's JWT.</li>
                            <li><strong>API Enforcement:</strong> Firebase Functions middleware validates the JWT and its role claim on every API request.</li>
                            <li><strong>Database Security:</strong> Firestore Security Rules read the `request.auth.token.role` to grant or deny access to specific documents and collections, ensuring data is protected at the source.</li>
                        </ol>
                        <p>This ensures that users can only access data and perform actions appropriate for their assigned role.</p>
                    </CardContent>
                </Card>
            </div>

            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>Simulated API Endpoints</CardTitle>
                    <CardDescription>The functions in <code>/src/services/data.ts</code> simulate our core API, which would be hosted on Firebase Functions.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Simulated Endpoint</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead>Role</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                             <TableRow>
                                <TableCell><code>GET /api/principal/consents</code></TableCell>
                                <TableCell>Retrieves a user's consent preferences for all services.</TableCell>
                                <TableCell><Badge variant="secondary">Data Principal</Badge></TableCell>
                            </TableRow>
                             <TableRow>
                                <TableCell><code>POST /api/principal/requests</code></TableCell>
                                <TableCell>Submits a new Data Subject Request (DSR).</TableCell>
                                <TableCell><Badge variant="secondary">Data Principal</Badge></TableCell>
                            </TableRow>
                             <TableRow>
                                <TableCell><code>GET /api/fiduciary/customers</code></TableCell>
                                <TableCell>Retrieves a list of a business's end-users.</TableCell>
                                <TableCell><Badge variant="outline">Data Fiduciary</Badge></TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell><code>GET /api/fiduciary/analytics</code></TableCell>
                                <TableCell>Gets compliance analytics for the business dashboard.</TableCell>
                                <TableCell><Badge variant="outline">Data Fiduciary</Badge></TableCell>
                            </TableRow>
                              <TableRow>
                                <TableCell><code>GET /api/processor/agreements</code></TableCell>
                                <TableCell>Retrieves all active Data Processing Agreements (DPAs).</TableCell>
                                <TableCell><Badge variant="destructive">Data Processor</Badge></TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell><code>GET /api/admin/businesses</code></TableCell>
                                <TableCell>Retrieves a list of all businesses on the platform.</TableCell>
                                <TableCell><Badge>Admin</Badge></TableCell>
                            </TableRow>
                             <TableRow>
                                <TableCell><code>GET /api/admin/support</code></TableCell>
                                <TableCell>Retrieves all support tickets.</TableCell>
                                <TableCell><Badge>Admin</Badge></TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

        </div>
    )
}
