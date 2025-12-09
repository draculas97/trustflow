
// This file simulates a backend data service.
// In a real application, this would be replaced with actual database calls.

import type { AnalyzeAppCodeOutput } from "@/ai/flows/analyze-app-code";

// Admin Data
const businesses = [
    { id: 'biz_1', name: 'App Inc.', plan: 'Pro', status: 'Active', joined: '2024-05-22' },
    { id: 'biz_2', name: 'Beta Corp.', plan: 'Enterprise', status: 'Active', joined: '2024-05-21' },
    { id: 'biz_3', name: 'Gamma LLC', plan: 'Free', status: 'Active', joined: '2024-05-20' },
    { id: 'biz_4', name: 'Delta Co.', plan: 'Onboarding', status: 'Onboarding', joined: '2024-05-19' },
    { id: 'biz_5', name: 'Epsilon Ltd.', plan: 'Enterprise', status: 'Churned', joined: '2024-05-18' },
];

const users = [
    { id: "usr_1", passportId: "stacia-usr-7b3f9c2a", name: "Liam Johnson", email: "liam@example.com", joined: "2024-05-22", lastActive: "2024-07-12", business: { id: "biz_1", name: "App Inc." }, avatarUrl: "https://i.pinimg.com/474x/d8/02/96/d8029624302c3a497047e0a9f1a14b00.jpg", consents: [ { id: "log_con_1", type: 'Marketing', granted: true, date: '2024-05-22' }, { id: "log_con_2", type: 'Analytics', granted: true, date: '2024-05-22' }, { id: "log_con_3", type: 'Personalization', granted: false, date: '2024-06-01' } ] },
    { id: "usr_2", passportId: "stacia-usr-ab123cde", name: "Olivia Smith", email: "olivia@example.com", joined: "2024-05-23", lastActive: "2024-07-11", business: { id: "biz_1", name: "App Inc." }, avatarUrl: "https://i.pinimg.com/474x/23/9c/6b/239c6b12a86a63584379a1a2b0d87de3.jpg", consents: [ { id: "log_con_4", type: 'Marketing', granted: false, date: '2024-05-23' }, { id: "log_con_5", type: 'Analytics', granted: true, date: '2024-05-23' } ] },
]

export type Ticket = { id: string; subject: string; priority: 'High' | 'Medium' | 'Low'; status: 'Open' | 'Resolved'; lastUpdate: string; from: string; details: string; };
const supportTickets: Ticket[] = [
    { id: 'tkt_1', subject: 'DSR overdue for Beta Corp.', priority: 'High', status: 'Open', lastUpdate: '2024-07-12', from: 'alice@betacorp.com', details: "We have a Data Subject Request for erasure that is now overdue. The request ID is dsr_beta_123. Can you please advise on the status?" },
    { id: 'tkt_2', subject: 'Onboarding question from Delta Co.', priority: 'Medium', status: 'Open', lastUpdate: '2024-07-12', from: 'bob@deltaco.com', details: "Hi, we're trying to set up our first consent banner and are unsure about the customization options. Can someone walk us through it?" },
    { id: 'tkt_3', subject: 'Billing inquiry for App Inc.', priority: 'Low', status: 'Open', lastUpdate: '2024-07-11', from: 'charlie@appinc.com', details: "Our recent invoice seems higher than expected. Can we get a detailed breakdown of the charges?" },
    { id: 'tkt_4', subject: 'User unable to login', priority: 'High', status: 'Resolved', lastUpdate: '2024-07-10', from: 'diana@gamma.llc', details: "One of our users (user_id: usr_gamma_456) is reporting that they cannot log in to their data portal. They are receiving a generic error message. We've confirmed there are no issues on our end." },
];

const rbacPermissions = {
    fiduciary: [
        { id: 'f_manage_team', label: 'Manage Team Members', free: false, pro: true, enterprise: true },
        { id: 'f_access_ai_analyzer', label: 'Access AI Analyzer', free: false, pro: true, enterprise: true },
        { id: 'f_access_legal_docs', label: 'Access Legal Doc Generator', free: false, pro: true, enterprise: true },
        { id: 'f_export_audit', label: 'Export Audit Logs', free: false, pro: false, enterprise: true },
        { id: 'f_view_analytics', label: 'View Analytics', free: true, pro: true, enterprise: true },
        { id: 'f_manage_customers', label: 'Manage Customers', free: true, pro: true, enterprise: true },
        { id: 'f_manage_dsr', label: 'Manage DSRs', free: true, pro: true, enterprise: true },
    ],
    principal: [
        { id: 'p_manage_passport', label: 'Manage Universal Passport', free: true, pro: true, enterprise: true },
        { id: 'p_file_grievance', label: 'File a Grievance', free: true, pro: true, enterprise: true },
        { id: 'p_access_knowledge_bank', label: 'Access Knowledge Bank', free: true, pro: true, enterprise: true },
    ],
    processor: [
        { id: 'pr_view_agreements', label: 'View DPAs', free: true, pro: true, enterprise: true },
        { id: 'pr_view_logs', label: 'View Audit Logs', free: true, pro: true, enterprise: true },
        { id: 'pr_view_security', label: 'View Security Posture', free: true, pro: true, enterprise: true },
    ],
};

const adminDashboardData = {
    stats: {
        totalBusinesses: '130',
        newBusinesses: '+5 this week',
        totalUsers: '15,230',
        totalConsents: '45,890',
        newConsents: '+1.2k today',
        openTickets: '3',
        highPriorityTickets: '1 high priority',
    },
    recentSignups: businesses.slice(0, 3).map(b => ({ name: b.name, plan: b.plan, date: b.joined })),
    systemStatus: [
        { service: 'API Gateway', status: 'Operational', statusColor: 'bg-green-500' },
        { service: 'Consent Database', status: 'Operational', statusColor: 'bg-green-500' },
        { service: 'AI Analyzer', status: 'Degraded Performance', statusColor: 'bg-yellow-500' },
        { service: 'User Portal', status: 'Operational', statusColor: 'bg-green-500' },
    ]
}

const adminAnalyticsData = {
    stats: {
        totalMrr: '$4,000',
        mrrChange: '+12% this month',
        activeBusinesses: '130',
        newBusinesses: '+5 new this week',
        totalEndUsers: '15,230',
        newUsers: '+200 today',
        apiRequests: '1.2M',
        apiSuccessRate: '99.9% success rate',
    },
    mrrData: [
        { month: "Jan", mrr: 2500 }, { month: "Feb", mrr: 2800 }, { month: "Mar", mrr: 3200 },
        { month: "Apr", mrr: 3100 }, { month: "May", mrr: 3500 }, { month: "Jun", mrr: 4000 },
    ],
    planDistributionData: [
        { name: 'Free', value: 55, fill: 'hsl(var(--chart-1))' },
        { name: 'Pro', value: 45, fill: 'hsl(var(--chart-2))' },
        { name: 'Enterprise', value: 30, fill: 'hsl(var(--chart-3))' },
    ]
}

// Business (Fiduciary) Data
export type AppAnalysis = AnalyzeAppCodeOutput & {
    id: string;
    appName: string;
    date: string;
};

const appAnalyses: AppAnalysis[] = [
    {
        id: 'analysis_1',
        appName: 'My E-Commerce App',
        date: '2024-07-10T10:00:00Z',
        dataFieldsRequiringConsent: ['email_address', 'full_name', 'shipping_address', 'payment_info', 'browsing_history'],
        consentPopUpCode: `<!DOCTYPE html>
<html>
<head>
<title>Consent Pop-up</title>
<style>
  /* Basic styles for the pop-up */
  .popup {
    position: fixed;
    bottom: 10px;
    left: 10px;
    background-color: white;
    border: 1px solid #ccc;
    padding: 20px;
    box-shadow: 0 0 10px rgba(0,0,0,0.1);
  }
</style>
</head>
<body>
  <div class="popup">
    <h2>We Value Your Privacy</h2>
    <p>We use cookies and collect data to improve your experience. Please review our policies and provide your consent.</p>
    <button>Accept</button>
    <button>Decline</button>
  </div>
</body>
</html>`,
        legalPolicies: 'A Privacy Policy and Terms of Service are required. Given the e-commerce nature, a Refund Policy is also highly recommended.'
    }
];

const customers = [
    { id: 'usr_1', name: 'Liam Johnson', email: 'liam@example.com', consents: { Marketing: true, Analytics: true }, lastActive: '2024-05-22' },
    { id: 'usr_2', name: 'Olivia Smith', email: 'olivia@example.com', consents: { Marketing: false, Analytics: true }, lastActive: '2024-05-21' },
    { id: 'usr_3', name: 'Noah Williams', email: 'noah@example.com', consents: { Marketing: true, Analytics: false }, lastActive: '2024-05-20' },
    { id: 'usr_4', name: 'Emma Brown', email: 'emma@example.com', consents: { Marketing: true, Analytics: true }, lastActive: '2024-05-19' },
    { id: 'usr_5', name: 'James Jones', email: 'james@example.com', consents: { Marketing: false, Analytics: false }, lastActive: '2024-05-18' },
];

const customerDetailsData = {
    'usr_1': {
        id: 'usr_1', name: 'Liam Johnson', email: 'liam@example.com', joined: '2024-05-22', lastActive: '2024-07-12',
        avatarUrl: 'https://placehold.co/100x100.png?text=LJ',
        consentHistory: [
            { id: 'log_1', type: 'Marketing', granted: true, date: '2024-05-22' },
            { id: 'log_2', type: 'Analytics', granted: true, date: '2024-05-22' }
        ],
    },
     'usr_2': {
        id: 'usr_2', name: 'Olivia Smith', email: 'olivia@example.com', joined: '2024-05-21', lastActive: '2024-07-11',
        avatarUrl: 'https://placehold.co/100x100.png?text=OS',
        consentHistory: [
            { id: 'log_3', type: 'Marketing', granted: false, date: '2024-05-21' },
            { id: 'log_4', type: 'Analytics', granted: true, date: '2024-05-21' },
            { id: 'log_5', type: 'Analytics', granted: false, date: '2024-06-10' },
            { id: 'log_6', type: 'Analytics', granted: true, date: '2024-07-01' }
        ],
    },
    'usr_3': {
        id: 'usr_3', name: 'Noah Williams', email: 'noah@example.com', joined: '2024-05-20', lastActive: '2024-07-10',
        avatarUrl: 'https://placehold.co/100x100.png?text=NW',
        consentHistory: [
            { id: 'log_7', type: 'Marketing', granted: true, date: '2024-05-20' },
            { id: 'log_8', type: 'Analytics', granted: false, date: '2024-05-20' }
        ],
    },
     'usr_4': {
        id: 'usr_4', name: 'Emma Brown', email: 'emma@example.com', joined: '2024-05-19', lastActive: '2024-07-12',
        avatarUrl: 'https://placehold.co/100x100.png?text=EB',
        consentHistory: [
            { id: 'log_9', type: 'Marketing', granted: true, date: '2024-05-19' },
            { id: 'log_10', type: 'Analytics', granted: true, date: '2024-05-19' }
        ],
    },
     'usr_5': {
        id: 'usr_5', name: 'James Jones', email: 'james@example.com', joined: '2024-05-18', lastActive: '2024-06-30',
        avatarUrl: 'https://placehold.co/100x100.png?text=JJ',
        consentHistory: [
            { id: 'log_11', type: 'Marketing', granted: false, date: '2024-05-18' },
            { id: 'log_12', type: 'Analytics', granted: false, date: '2024-05-18' }
        ],
    },
};

const auditLogs = [
    { id: 'log_1', timestamp: '2024-05-22 14:30:15', actor: 'user_123', action: 'Consent Given', type: 'Marketing', details: 'User opted-in via modal', ip: '192.168.1.1' },
    { id: 'log_2', timestamp: '2024-05-22 10:05:42', actor: 'admin_456', action: 'Policy Updated', type: 'Privacy Policy', details: 'Version 2.1 published', ip: '10.0.0.1' },
    { id: 'log_3', timestamp: '2024-05-21 18:20:00', actor: 'user_789', action: 'DSR Created', type: 'Data Erasure', details: 'Request ID: dsr_abc', ip: '203.0.113.25' },
    { id: 'log_4', timestamp: '2024-05-21 09:00:00', actor: 'user_123', action: 'Consent Revoked', type: 'Analytics', details: 'User opted-out from settings page', ip: '192.168.1.1' },
    { id: 'log_5', timestamp: '2024-05-20 11:45:33', actor: 'system', action: 'Data Processed', type: 'Payment', details: 'Processed by partner: Stripe', ip: 'N/A' },
];

const dsrRequests = [
    { id: 'dsr_1', type: 'Data Erasure', user: 'Liam Johnson', received: '2024-05-22', due: '2024-06-21', status: 'Pending' },
    { id: 'dsr_2', type: 'Data Access', user: 'Olivia Smith', received: '2024-05-20', due: '2024-06-19', status: 'Completed' },
    { id: 'dsr_3', type: 'Data Rectification', user: 'Noah Williams', received: '2024-05-18', due: '2024-06-17', status: 'Completed' },
    { id: 'dsr_4', type: 'Data Access', user: 'Emma Brown', received: '2024-05-15', due: '2024-06-14', status: 'Pending' },
    { id: 'dsr_5', type: 'Data Erasure', user: 'James Jones', received: '2024-04-25', due: '2024-05-25', status: 'Overdue' },
];

const teamSettings = {
    teamMembers: [
        { name: "Alice Johnson", email: "alice@myawesomeapp.com", role: "Admin", avatar: "https://i.pinimg.com/474x/d8/02/96/d8029624302c3a497047e0a9f1a14b00.jpg" },
        { name: "Bob Williams", email: "bob@myawesomeapp.com", role: "Developer", avatar: "https://i.pinimg.com/474x/23/9c/6b/239c6b12a86a63584379a1a2b0d87de3.jpg" },
        { name: "Charlie Brown", email: "charlie@myawesomeapp.com", role: "Viewer", avatar: "https://i.pinimg.com/474x/6c/58/bc/6c58bc33379659a868516515867a5f6e.jpg" },
        { name: "Diana Miller", email: "diana@myawesomeapp.com", role: "Analyst", avatar: "https://i.pinimg.com/474x/4b/f3/77/4bf3774828d50f588941f0217a14e564.jpg" },
    ],
    permissions: [
      { id: "view_analytics", label: "View Analytics" }, { id: "manage_dsr", label: "Manage DSRs" },
      { id: "access_ai_tools", label: "Access AI Tools" }, { id: "manage_team", label: "Manage Team Members" },
      { id: "manage_billing", label: "Manage Billing" },
    ]
}

const fiduciaryAnalyticsData = {
    stats: {
        complianceScore: '98%',
        complianceScoreDesc: 'Excellent Standing',
        consentRate: '91.2%',
        consentRateChange: '+1.2% this month',
        overdueDsrs: '1',
        overdueDsrsDesc: 'Due 2 days ago',
        avgResponseTime: '4.2 Days',
        avgResponseTimeChange: 'vs 3.8 days last month',
    },
    consentTrendData: [
        { month: "Jan", rate: 85 }, { month: "Feb", rate: 88 }, { month: "Mar", rate: 86 },
        { month: "Apr", rate: 90 }, { month: "May", rate: 89 }, { month: "Jun", rate: 91 },
    ],
    dsrBreakdownData: [
        { name: 'Access', value: 12, fill: 'hsl(var(--chart-1))' },
        { name: 'Erasure', value: 5, fill: 'hsl(var(--chart-2))' },
        { name: 'Rectification', value: 3, fill: 'hsl(var(--chart-3))' },
    ],
    insights: {
        risk: {
            title: "Risk Prediction: High DSR Volume Expected",
            description: "Our AI predicts a 30% increase in Data Erasure requests next month.",
            dialog: {
                title: "Detailed Insight: DSR Volume Prediction",
                description: "A deep-dive into the factors driving this prediction.",
                contentHtml: "<h4>Summary</h4><p>Our predictive model indicates a <strong>30% month-over-month increase</strong> in Data Subject Requests (DSRs), specifically for 'Data Erasure'.</p><h4>Key Factors</h4><ul><li><strong>Recent Campaign:</strong> Your \"Sign-Up & Win\" campaign last quarter acquired over 5,000 new users. A common pattern is a spike in erasure requests 3-4 months post-campaign.</li><li><strong>User Cohort:</strong> This user cohort shows a 15% higher rate of unsubscribing from marketing emails compared to your average user, indicating lower long-term engagement.</li><li><strong>Seasonal Trends:</strong> We typically observe a 5-10% increase in DSRs at the end of the fiscal quarter as users clean up their digital footprint.</li></ul><h4>Recommendations</h4><ol><li><strong>Review DSR Workflow:</strong> Ensure your automated erasure process is functioning correctly and can handle increased volume.</li><li><strong>Allocate Resources:</strong> Brief your support team on the potential increase in manual verification tasks.</li><li><strong>Analyze Campaign ROI:</strong> Consider the cost of fulfilling these DSRs when calculating the final ROI for similar future campaigns.</li></ol>"
            }
        },
        opportunity: {
            title: "Opportunity: Improve Consent Rate",
            description: "The consent rate for your 'Marketing' policy is 15% lower on mobile devices.",
            dialog: {
                title: "Detailed Insight: Consent Rate Optimization",
                description: "Analysis of the mobile vs. desktop consent rate discrepancy.",
                contentHtml: "<h4>Summary</h4><p>We've identified a significant performance gap in your 'Marketing' consent opt-in rate. While your desktop users consent at <strong>72%</strong>, your mobile users only consent at <strong>57%</strong>—a 15-point difference.</p><h4>Analysis</h4><ul><li><strong>Banner Design:</strong> On mobile, your consent banner covers 40% of the screen and requires scrolling to see all options, which often leads to users dismissing it without reading.</li><li><strong>Language Complexity:</strong> The consent description uses legal terminology that has a Flesch-Kincaid readability score of 35 (difficult). Simpler language generally performs better.</li></ul><h4>Recommendations</h4><ol><li><strong>A/B Test Banner Design:</strong> We suggest testing a less intrusive, bottom-bar style banner on mobile devices.</li><li><strong>Simplify Language:</strong> Try rephrasing \"Grant consent for promotional communications and third-party advertising partners\" to \"Receive special offers and ads tailored to you.\"</li><li><strong>Implement One-Click Opt-In:</strong> For non-essential cookies, allow users to accept with a single click rather than navigating multiple checkboxes.</li></ol>"
            }
        }
    }
}

// User (Principal) Data
const portalDashboardData = {
    recentActivity: [
        { service: 'App Inc.', action: 'Marketing consent granted', date: '2024-05-22' },
        { service: 'Beta Corp.', action: 'Data Access request sent', date: '2024-05-21' },
        { service: 'Gamma LLC', action: 'Location services revoked', date: '2024-05-20' },
    ]
}

const preferences = [
    { name: "App Inc.", description: "Social media and networking application.", consents: [ { id: "app-marketing", label: "Marketing", enabled: true }, { id: "app-analytics", label: "Performance Analytics", enabled: true }, { id: "app-personalization", label: "Content Personalization", enabled: true }, ] },
    { name: "Beta Corp.", description: "E-commerce and online shopping.", consents: [ { id: "beta-marketing", label: "Marketing", enabled: false }, { id: "beta-analytics", label: "Performance Analytics", enabled: true }, { id: "beta-location", label: "Location for delivery", enabled: true }, ] },
    { name: "Gamma LLC", description: "Productivity and team collaboration tools.", consents: [ { id: "gamma-analytics", label: "Performance Analytics", enabled: true }, ] },
];

const userDsrRequests = [
    { id: 'dsr_usr_1', service: 'App Inc.', type: 'Data Access', status: 'Completed', submitted: '2024-05-20' },
    { id: 'dsr_usr_2', service: 'Beta Corp.', type: 'Data Erasure', status: 'Pending', submitted: '2024-05-28' },
    { id: 'dsr_usr_3', service: 'Gamma LLC', type: 'Data Access', status: 'Rejected', submitted: '2024-05-15' },
];

const passportData = {
    user: {
        name: "John Doe",
        avatarUrl: "https://placehold.co/100x100.png",
        fallback: "JD"
    },
    passportSettings: [
        { id: "marketing", label: "Marketing Communications", description: "Allow promotional offers and newsletters.", enabled: true },
        { id: "analytics", label: "Analytics & Performance", description: "Allow tracking for service improvement.", enabled: true },
        { id: "personalization", label: "Content Personalization", description: "Allow tailored content based on your activity.", enabled: false },
        { id: "third-party", label: "Third-Party Data Sharing", description: "Allow sharing of anonymized data with partners.", enabled: false },
        { id: "location", label: "Precise Location Services", description: "Allow use of your device's precise location.", enabled: false },
    ],
    usageHistory: [
        { id: 'log_ppt_1', service: 'App Inc.', action: 'Connected via QR Scan', date: '2024-05-28 10:00:00' },
        { id: 'log_ppt_2', service: 'Beta Corp.', action: 'Synced Preferences', date: '2024-05-27 15:30:12' },
        { id: 'log_ppt_3', service: 'App Inc.', action: 'Synced Preferences', date: '2024-05-28 11:05:00' },
    ]
}

const gamificationData = {
    leaderboardData: [
        { rank: 1, name: "Privacy Pro", points: 1250, avatar: "https://i.pinimg.com/474x/d8/02/96/d8029624302c3a497047e0a9f1a14b00.jpg" },
        { rank: 2, name: "You (John Doe)", points: 1100, avatar: "https://placehold.co/100x100.png" },
        { rank: 3, name: "Data Guardian", points: 980, avatar: "https://i.pinimg.com/474x/23/9c/6b/239c6b12a86a63584379a1a2b0d87de3.jpg" },
        { rank: 4, name: "Secure Sam", points: 850, avatar: "https://i.pinimg.com/474x/6c/58/bc/6c58bc33379659a868516515867a5f6e.jpg" },
        { rank: 5, name: "Consent King", points: 720, avatar: "https://i.pinimg.com/474x/4b/f3/77/4bf3774828d50f588941f0217a14e564.jpg" },
    ],
    checklistItems: [
        { id: "check1", label: "Set up your Universal Consent Passport", completed: true },
        { id: "check2", label: "Review consent settings for 3 services", completed: true },
        { id: "check3", label: "Learn about your 'Right to Erasure' in the Knowledge Bank", completed: false },
        { id: "check4", label: "Submit your first Data Access Request", completed: false },
        { id: "check5", label: "Share your Passport with a new service", completed: false },
    ]
}

const knowledgeBase = [
    {
        category: "Your Fundamental Rights",
        description: "Understand the core rights you have over your personal data under modern privacy laws like GDPR and DPDP.",
        articles: [
            { slug: "right-to-consent", title: "The Right to Consent", summary: "Learn what constitutes valid consent and how you can manage it.", readingTime: "3 min read", contentHtml: "<h3>What is Consent?</h3><p>Consent is your explicit permission for a service to collect, use, or share your personal data. For consent to be valid under most privacy laws (like GDPR), it must be:</p><ul><li><strong>Freely Given:</strong> You cannot be forced or coerced into giving consent.</li><li><strong>Specific:</strong> Consent must be for a particular purpose. A company can't ask for a single, broad consent for many different activities.</li><li><strong>Informed:</strong> You must be told exactly what you're consenting to, who is collecting the data, and how it will be used.</li><li><strong>Unambiguous:</strong> It must be a clear, affirmative action. Pre-ticked boxes or inactivity do not count as consent.</li></ul><h3>Withdrawing Consent</h3><p>Just as you have the right to give consent, you have the right to withdraw it at any time. The process for withdrawing consent must be as easy as it was to give it. Once you withdraw consent, the service must stop processing your data for that specific purpose.</p>" },
            { slug: "right-to-access", title: "The Right to Access", summary: "You have the right to know what data is held about you.", readingTime: "2 min read", contentHtml: "<h3>Your Data, Your Right to See It</h3><p>The Right to Access, often called a Data Subject Access Request (DSAR or SAR), gives you the power to ask any organization for a copy of the personal data they hold about you. They must provide this information, typically within one month, free of charge.</p><h3>What Can You Ask For?</h3><p>When you make a request, you are entitled to receive:</p><ul><li>A copy of your personal data.</li><li>Confirmation that they are processing your data.</li><li>The purposes of the data processing.</li><li>The categories of personal data concerned.</li><li>Any recipients to whom the data has been or will be disclosed.</li></ul>" },
            { slug: "right-to-erasure", title: "The Right to Erasure", summary: "Often called the 'Right to be Forgotten', this allows you to have your data deleted.", readingTime: "4 min read", contentHtml: "<h3>The Right to be Forgotten</h3><p>This right allows you to request the deletion of your personal data. However, it's not an absolute right and only applies in certain situations, such as:</p><ul><li>The data is no longer necessary for the purpose for which it was originally collected.</li><li>You withdraw your consent.</li><li>The data has been unlawfully processed.</li><li>There is a legal obligation to erase the data.</li></ul><h3>When Does it Not Apply?</h3><p>A service can refuse to delete your data if it's needed to exercise the right of freedom of expression, to comply with a legal obligation, for public health purposes, or for the establishment, exercise, or defense of legal claims.</p>" },
            { slug: "right-to-rectification", title: "The Right to Rectification", summary: "Ensuring the data held about you is accurate and complete.", readingTime: "2 min read", contentHtml: "<h3>Keeping Data Accurate</h3><p>If you find that the personal data an organization holds about you is inaccurate or incomplete, you have the right to have it corrected. This is known as the Right to Rectification.</p><p>Once you make a request, the organization must respond within one month. If they have shared the inaccurate data with any third parties, they must also inform them of the correction, unless it is impossible or involves disproportionate effort.</p>" },
        ]
    },
    {
        category: "Legal & Compliance",
        description: "Learn about the key players and regulations in the data privacy landscape.",
        articles: [
            { slug: "what-is-a-data-fiduciary", title: "What is a Data Fiduciary?", summary: "The entity that determines the 'why' and 'how' of data processing.", readingTime: "2 min read", contentHtml: "<h3>The Decision-Maker</h3><p>A Data Fiduciary is any entity (like a company, government agency, or non-profit) that, alone or in conjunction with others, determines the purposes and means of processing personal data. In simpler terms, they are the primary decision-makers who control why and how data is collected and used.</p><p>They bear the ultimate responsibility for protecting your data and complying with privacy laws. It is the Fiduciary's job to obtain your consent, ensure data accuracy, and respond to your data subject requests.</p>" },
            { slug: "what-is-a-data-processor", title: "What is a Data Processor?", summary: "An entity that processes data on behalf of a Fiduciary.", readingTime: "2 min read", contentHtml: "<h3>Acting on Instructions</h3><p>A Data Processor is a separate entity that processes personal data on behalf of a Data Fiduciary. They do not own the data or decide how it's used; they simply provide a service and act on the Fiduciary's instructions.</p><p>Common examples include:</p><ul><li>Cloud storage providers (like AWS or Google Cloud).</li><li>SaaS companies providing services like analytics or email marketing.</li><li>Payroll processing companies.</li></ul><p>A legal contract, known as a Data Processing Agreement (DPA), must be in place between the Fiduciary and the Processor, outlining the processor's responsibilities and limitations.</p>" },
        ]
    }
];


// Processor Data
const dpaAgreements = [
    { id: 'dpa_1', fiduciary: 'App Inc.', status: 'Active', effectiveDate: '2024-01-01', details: 'Standard DPA for processing user analytics data.' },
    { id: 'dpa_2', fiduciary: 'Beta Corp.', status: 'Active', effectiveDate: '2023-11-15', details: 'DPA covering e-commerce transaction data processing.' },
    { id: 'dpa_3', fiduciary: 'Gamma LLC', status: 'Active', effectiveDate: '2024-03-01', details: 'Agreement for processing collaborative tool usage data.' },
    { id: 'dpa_4', fiduciary: 'New Client Inc.', status: 'Pending', effectiveDate: 'N/A', details: 'Awaiting signature from New Client Inc.' },
];

const processorLogs = [
    { id: 'log_p_1', timestamp: '2024-05-22 14:30:15', fiduciary: 'App Inc.', event: 'Data Received', status: 'Success', ip: '192.168.1.1', details: 'Received batch of 1000 user events.' },
    { id: 'log_p_2', timestamp: '2024-05-22 14:31:02', fiduciary: 'Beta Corp.', event: 'Data Processed', status: 'Success', ip: '10.0.0.5', details: 'Processed 500 payment transactions.' },
    { id: 'log_p_3', timestamp: '2024-05-22 14:32:51', fiduciary: 'App Inc.', event: 'Data Transmitted', status: 'Success', ip: '192.168.1.1', details: 'Transmitted aggregated analytics to data warehouse.' },
    { id: 'log_p_4', timestamp: '2024-05-22 15:00:00', fiduciary: 'Gamma LLC', event: 'Data Received', status: 'Failed', ip: '172.16.0.10', details: 'Failed due to malformed payload.' },
    { id: 'log_p_5', timestamp: '2024-05-22 15:01:10', fiduciary: 'Gamma LLC', event: 'Data Received', status: 'Success', ip: '172.16.0.10', details: 'Received re-transmitted payload successfully.' },
];

const securityPosture = [
    { title: "Encryption Standards", value: "AES-256 (at rest), TLS 1.3 (in transit)", description: "All data is encrypted using industry-leading protocols.", details: "We enforce AES-256 encryption for all data stored in our databases and on disk. All data transferred over the network, both internally and externally, is protected with TLS 1.3, ensuring end-to-end encryption." },
    { title: "Access Control", value: "Principle of Least Privilege", description: "Access to production systems is restricted to authorized personnel only.", details: "Our access control policy is based on the Principle of Least Privilege. This means employees are only granted the minimum level of access necessary to perform their job functions. All access is logged and regularly reviewed." },
    { title: "Authentication", value: "Multi-Factor Authentication (MFA)", description: "MFA is mandatory for all internal systems and services.", details: "To protect against unauthorized access, Multi-Factor Authentication (MFA) is enforced for all employees accessing internal systems, including email, VPN, and cloud infrastructure. We support both authenticator apps and hardware security keys." },
    { title: "Biometric Security", value: "Enabled for Physical Access", description: "Physical access to data centers is secured with biometric controls.", details: "Our data centers are physically secured with multiple layers of protection, including 24/7 on-site security, video surveillance, and biometric access controls (fingerprint and iris scans) to ensure only authorized personnel can enter." },
    { title: "Network Security", value: "Firewall & Intrusion Detection", description: "Our network is protected against unauthorized access and malicious activity.", details: "We utilize a combination of Web Application Firewalls (WAF), network firewalls, and Intrusion Detection/Prevention Systems (IDS/IPS) to monitor and protect our network from threats in real-time. Regular vulnerability scanning is performed." },
    { title: "Compliance Certifications", value: "SOC 2 Type II, ISO 27001", description: "Independently audited and certified for security and compliance.", details: "We undergo regular, independent third-party audits to verify our security and compliance controls. Our SOC 2 Type II and ISO 27001 certifications demonstrate our commitment to maintaining the highest standards of data security and privacy." },
];

const processorDashboardData = {
    stats: {
        activeFiduciaries: '3',
        processingInstructions: '12',
        eventsToday: '14,502',
        securityIncidents: '0',
    },
    recentLogs: processorLogs.slice(0, 3)
}

// Service Functions
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function getBusinesses() { await delay(50); return businesses; }
export async function addBusiness(business: { name: string, plan: string }) {
    await delay(500);
    const newBusiness = {
        id: `biz_${businesses.length + 1}`,
        name: business.name,
        plan: business.plan,
        status: 'Active',
        joined: new Date().toISOString().split('T')[0],
    };
    businesses.unshift(newBusiness); // Add to the top of the list
    return newBusiness;
}
export async function getBusinessDetails(id: string) { await delay(50); const business = businesses.find(b => b.id === id); if (!business) return null; return { ...business, users: users.filter(u => u.business.id === id), admin: { name: 'John Doe', email: 'john@appinc.com' }, website: 'https://appinc.com' }; }
export async function getUserDetails(id: string) { await delay(50); return users.find(u => u.id === id); }
export async function getSupportTickets() { await delay(50); return supportTickets; }
export async function getRbacPermissions() { await delay(50); return rbacPermissions; }
export async function getAdminDashboardData() { await delay(50); return adminDashboardData; }
export async function getAdminAnalyticsData() { await delay(50); return adminAnalyticsData; }

export async function getCustomers() { await delay(50); return customers; }
export async function getCustomerDetails(customerId: keyof typeof customerDetailsData) { await delay(50); return customerDetailsData[customerId] || null; }
export async function getAuditLogs() { await delay(50); return auditLogs; }
export async function getDsrRequests() { await delay(50); return dsrRequests; }
export async function getTeamSettings() { await delay(50); return teamSettings; }
export async function getFiduciaryAnalyticsData() { await delay(50); return fiduciaryAnalyticsData; }

// App Analysis (Vault)
export async function addAppAnalysis(analysisData: Omit<AppAnalysis, 'id' | 'date'>) {
    await delay(500);
    const newAnalysis: AppAnalysis = {
        id: `analysis_${appAnalyses.length + 1}`,
        date: new Date().toISOString(),
        ...analysisData,
    };
    appAnalyses.unshift(newAnalysis);
    return newAnalysis;
}
export async function getAppAnalyses() { await delay(50); return appAnalyses; }


// User (Principal) Data
export async function getPortalDashboardData() { await delay(50); return portalDashboardData; }
export async function getPreferences() { await delay(50); return preferences; }
export async function getUserDsrRequests() { await delay(50); return userDsrRequests; }
export async function getPassportData() { await delay(50); return passportData; }
export async function getGamificationData() { await delay(50); return gamificationData; }

export async function getKnowledgeBase() {
    await delay(50);
    return knowledgeBase;
}

export async function getKnowledgeBaseArticle(slug: string) {
    await delay(50);
    for (const category of knowledgeBase) {
        const article = category.articles.find(a => a.slug === slug);
        if (article) {
            return { ...article, category: category.category };
        }
    }
    return null;
}

export async function getDpaAgreements() { await delay(50); return dpaAgreements; }
export async function getProcessorLogs() { await delay(50); return processorLogs; }
export async function getSecurityPosture() { await delay(50); return securityPosture; }
export async function getProcessorDashboardData() { await delay(50); return processorDashboardData; }

// Principal Settings
export async function getPrincipalSettingsProfile() {
    await delay(50);
    return { name: "Data Principal", email: "principal@stacia.com", avatarUrl: "https://i.pinimg.com/474x/4b/f3/77/4bf3774828d50f588941f0217a14e564.jpg", passportId: "stacia-usr-ab123cde" };
}

// Processor Settings
export async function getProcessorSettingsProfile() {
    await delay(50);
    return { name: "Data Processor Admin", email: "processor@stacia.com", avatarUrl: "https://i.pinimg.com/474x/6c/58/bc/6c58bc33379659a868516515867a5f6e.jpg", companyName: "Processing Inc." };
}
