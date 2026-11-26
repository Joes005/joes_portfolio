export const projects = [
  {
    id: "loan-management-system",
    slug: "loan-management-system",
    altSlug: "finvels",
    altSlugs: ["loan-management", "finvels"],
    title: "Loan Management System",
    brandName: "FINVELS / ORANGECRED",
    status: "Completed",
    statusDetail: "Completed (Private Client System · Internal Enterprise MVP)",
    category: "FinTech & Credit Operations",
    domain: "Microfinance & Branch-Based Lending",
    year: "2024",
    client: "Microfinance Institution & Branch Network",
    tagline: "Multi-Branch Credit Processing, Approval Workflows & Repayment Engine",
    shortDescription:
      "A branch-based microfinance loan management platform organizing borrower onboarding, joint-liability group governance, multi-tier approval lifecycles, and automated weekly repayments.",
    projectsOverview:
      "A financial operations application designed to streamline rural and semi-urban microfinance lending. It manages borrower registration, KYC verification, multi-stage approval gates, automated weekly repayments, and branch cashbook accounting with strict relational auditability.",
    coreCapabilities: [
      "Borrower onboarding & KYC document verification",
      "Multi-tier approval pipeline (RM → BM → QC → Disbursement)",
      "Automated weekly repayment schedules & delinquency monitoring",
      "Branch cashbook accounting & cashflow ledger"
    ],
    description:
      "A branch-based microfinance loan management platform designed to organize borrower onboarding, joint-liability group governance, multi-tier credit approval lifecycles, automated repayment schedules, and branch cashbook accounting.",
    overview:
      "Engineered to streamline rural and semi-urban microfinance operations, the platform manages the entire lifecycle of micro-credit: from borrower registration and KYC verification to branch-level approval gates, disbursement, and weekly repayment tracking. It enforces operational controls across Relationship Managers, Branch Managers, Quality Checkers, and Accountants, replacing manual record-keeping with an auditable relational system.",
    problem:
      "Field lending operations suffered from fragmented paper registers, unauthorized disbursements, manual interest calculation discrepancies, and delayed overdue tracking across distributed branches. Without structured verification gates, credit officers faced reconciliation lag and high audit vulnerability.",
    solution:
      "Architected a centralized, role-governed lending platform in Laravel and React. Implemented a strict 4-stage loan approval pipeline (Application → Branch Review → Quality Verification → Disbursement), automated weekly repayment schedule generation with decimal precision, and integrated branch cashbook accounting.",
    engineeringApproach:
      "Employed a clean separation between the React SPA and a stateless Laravel REST API. All financial mutations execute within explicit database transactions with foreign key cascades restricted on critical accounts. Applied token-based Sanctum authentication and role middleware ensuring field officers can only submit and view loans within their designated branches.",
    systemArchitecture: {
      frontend: "React 19 SPA with Tailwind CSS, Lucide icons, and zero-reload Tamil/English bilingual localization (Noto Sans Tamil font).",
      backend: "PHP 8.2+ Laravel REST API with Laravel Sanctum token authentication and role-based route middleware.",
      database: "MySQL 8.0 (InnoDB) with explicit foreign key constraints, composite indexing, and DECIMAL(12,2) monetary representations.",
      auth: "Sanctum bearer token authentication with granular role enforcement (Super Admin, Branch Manager, Relationship Manager, Quality Checker, Accountant).",
      api: "RESTful JSON endpoints under /api for members, groups, loans, repayments, cashbook entries, and branch reports.",
      storage: "Local storage with Laravel storage symlink for member KYC identification documents, photos, and Aadhaar/PAN records.",
      caching: "Database query caching and indexed lookups on branch and loan status keys.",
      jobs: "Scheduled cron workers for delinquency monitoring and overdue installment status transitions.",
      deployment: "Local XAMPP / Apache production deployment with environment-isolated configurations."
    },
    coreModules: [
      {
        name: "Member Onboarding & KYC Vault",
        description: "Manages borrower profiles, bank account records, and KYC document attachments (Aadhaar, PAN, Voter ID, and photo uploads)."
      },
      {
        name: "Joint-Liability Group (JLG) Management",
        description: "Organizes borrowers into village lending groups with assigned Relationship Managers to maintain collective peer accountability."
      },
      {
        name: "Multi-Tier Loan Approval Pipeline",
        description: "Enforces strict sequential review: RM application submission, Branch Manager appraisal, Quality Checker verification, and disbursement authorization."
      },
      {
        name: "Repayment Schedule & Overdue Tracking",
        description: "Auto-generates weekly EMI schedules upon disbursement; tracks pending, partial, paid, and overdue installments with collector attribution."
      },
      {
        name: "Branch Cashbook & Petty Cash Ledger",
        description: "Records daily operational incomes and branch expenses categorized by expense type for full physical branch accountability."
      },
      {
        name: "Super-Admin Audits & Reporting",
        description: "Provides portfolio-at-risk telemetry, disbursement logs, collection summaries, and downloadable CSV audit reports."
      }
    ],
    databaseIntegrity: {
      entities: "branches, groups, members, loans, repayment_schedules, cashbook, expense_categories, activity_logs, users.",
      relationships: "Loans belong to Members and Branches with optional Group associations; Repayment Schedules are strictly bound to Loans with ON DELETE CASCADE.",
      invariants: "Status transitions follow strict database enums ('pending', 'bm_approved', 'qc_approved', 'disbursed', 'closed'). Repayments require valid collector foreign keys.",
      precision: "All financial balances, principal sums, and EMI installments utilize DECIMAL(12,2) to eliminate binary floating-point drift."
    },
    securityAccess: {
      authentication: "Bearer token authentication powered by Laravel Sanctum with token expiration and revocable sessions.",
      authorization: "Role-Based Access Control partitioning access between Super Admin, Branch Manager, Relationship Manager, Quality Checker, and Accountant.",
      fieldScoping: "Branch scoping ensures Relationship Managers interact only with groups and members assigned to their respective branch.",
      auditTrail: "Immutable activity logs record operational events (application, approval, rejection, disbursement, and collection)."
    },
    highlights: [
      "Strict 4-stage loan approval state machine (Apply → BM → QC → Disburse)",
      "Automated weekly amortization schedule generation upon disbursement",
      "Bilingual dynamic UI toggle (Tamil / English) with Noto Sans Tamil typography",
      "Role-partitioned branch operations with cashbook expense tracking"
    ],
    features: [
      "Borrower KYC & Identification Vault (Aadhaar, PAN, Bank Details)",
      "Joint-Liability Group (JLG) Hierarchy & Center Meeting Tracking",
      "Sequential Multi-Role Approval Workflow with Audit Remarks",
      "Automated Weekly Repayment Schedule Calculation (DECIMAL 12,2)",
      "Branch Cashbook Ledger with Categorized Expense Tracking",
      "Comprehensive CSV Export for Branch Collections & Overdue Accounts"
    ],
    tech: ["React 19", "PHP Laravel", "MySQL 8.0 (InnoDB)", "Laravel Sanctum", "Tailwind CSS", "REST API"],
    techStack: {
      frontend: ["React 19", "Vite", "Tailwind CSS", "Lucide React", "Noto Sans Tamil Web Font"],
      backend: ["PHP 8.2+", "Laravel 11/13 REST API", "Laravel Sanctum Token Auth"],
      database: ["MySQL 8.0 (InnoDB)", "Composite Indexing", "DECIMAL(12,2) Precision"],
      auth: ["Sanctum Bearer Tokens", "Role-Based Middleware Guards"],
      infrastructure: ["Apache / XAMPP", "Composer", "Git Version Control"],
      testing: ["PHPUnit API Integration Tests", "Manual Multi-Role Workflow Audits"]
    },
    color: "#F59E0B",
    featured: true,
    accentGlow: "rgba(245, 158, 11, 0.25)",
    metrics: [
      { label: "Approval Pipeline", value: "4-Stage", change: "Enforced Gates" },
      { label: "Monetary Precision", value: "DECIMAL(12,2)", change: "Zero Float Drift" },
      { label: "Data Integrity", value: "Foreign Keys", change: "Restricted Cascade" },
      { label: "Localization", value: "Tamil / EN", change: "Zero-Reload Switch" }
    ],
    tradeoffs: [
      {
        question: "Why enforce a sequential 4-tier approval state machine rather than simple status flags?",
        answer: "In microfinance, allowing disbursement directly after a field officer's entry invites fraud. Enforcing database-level state progression ('pending' -> 'bm_approved' -> 'qc_approved' -> 'disbursed') with distinct user foreign keys ('bm_approved_by', 'qc_approved_by', 'disbursed_by') creates an unforgeable separation of duties."
      },
      {
        question: "Why pre-generate weekly repayment schedule rows upon disbursement instead of dynamic calculation?",
        answer: "Dynamically calculating due dates and amounts during every collection query causes performance degradation and opens risk of calculation discrepancies. Generating immutable schedule rows ('repayment_schedules') upon disbursement ensures fixed due dates, deterministic installment numbers, and atomic payment allocations."
      },
      {
        question: "Why include a bilingual Tamil / English toggle rendered with Noto Sans Tamil?",
        answer: "Field relationship managers in rural branch clusters operate primarily in regional languages. Providing a zero-reload Tamil interface with optimized web font rendering ensured high adoption, zero input error rates, and rapid field onboarding."
      }
    ],
    schemaSnippet: `-- Microfinance Loan Lifecycle & Repayment Schedule Schema
CREATE TABLE loans (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    loan_code VARCHAR(64) NOT NULL UNIQUE,
    member_id BIGINT UNSIGNED NOT NULL,
    branch_id BIGINT UNSIGNED NOT NULL,
    group_id BIGINT UNSIGNED NULL,
    product_name VARCHAR(128) NOT NULL,
    principal DECIMAL(12, 2) NOT NULL,
    interest_rate DECIMAL(5, 2) DEFAULT 0.00,
    tenure_weeks INT UNSIGNED NOT NULL,
    weekly_emi DECIMAL(12, 2) NOT NULL,
    status ENUM('pending', 'bm_approved', 'bm_rejected', 'qc_approved', 'qc_rejected', 'disbursed', 'closed') DEFAULT 'pending',
    applied_by BIGINT UNSIGNED NOT NULL,
    bm_approved_by BIGINT UNSIGNED NULL,
    bm_approved_at TIMESTAMP NULL,
    bm_remarks VARCHAR(255) NULL,
    qc_approved_by BIGINT UNSIGNED NULL,
    qc_approved_at TIMESTAMP NULL,
    qc_remarks VARCHAR(255) NULL,
    disbursed_by BIGINT UNSIGNED NULL,
    disbursed_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_loan_member FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE,
    CONSTRAINT fk_loan_branch FOREIGN KEY (branch_id) REFERENCES branches(id) ON DELETE CASCADE,
    INDEX idx_branch_status (branch_id, status)
) ENGINE=InnoDB;

CREATE TABLE repayment_schedules (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    loan_id BIGINT UNSIGNED NOT NULL,
    installment_no INT UNSIGNED NOT NULL,
    due_date DATE NOT NULL,
    amount_due DECIMAL(12, 2) NOT NULL,
    amount_paid DECIMAL(12, 2) DEFAULT 0.00,
    status ENUM('pending', 'partial', 'paid', 'overdue') DEFAULT 'pending',
    paid_at TIMESTAMP NULL,
    collected_by BIGINT UNSIGNED NULL,
    CONSTRAINT fk_schedule_loan FOREIGN KEY (loan_id) REFERENCES loans(id) ON DELETE CASCADE,
    INDEX idx_loan_installment (loan_id, installment_no),
    INDEX idx_due_status (due_date, status)
) ENGINE=InnoDB;`,
    architectureFlow: [
      { step: "01", name: "Borrower KYC", desc: "Relationship Manager registers member with identification documents and bank details" },
      { step: "02", name: "Branch Appraisal", desc: "Branch Manager inspects group meeting notes and approves loan application with remarks" },
      { step: "03", name: "Quality Check", desc: "Quality Checker validates compliance documents and approves profile for disbursement" },
      { step: "04", name: "Disbursement", desc: "Disbursing officer commits transaction; full weekly repayment schedule is auto-generated" },
      { step: "05", name: "Collection Ledger", desc: "Weekly installment collections recorded against specific schedule rows with cashier attribution" }
    ],
    contributions: [
      "Engineered full backend relational schema in Laravel migrations across members, loans, schedules, and cashbooks.",
      "Implemented strict state machine authorization logic in Laravel controllers enforcing sequential review gates.",
      "Constructed the React 19 frontend interface with role-based routing and live status filters.",
      "Built the client-side bilingual translation layer (Tamil / English) with browser persistence and Noto Sans Tamil typography.",
      "Developed export pipelines for collection reports, overdue analysis, and cashbook summaries."
    ],
    results: [
      "Successfully delivered working loan processing lifecycle verified across all 5 operational roles.",
      "Eliminated manual interest computation discrepancies via deterministic backend schedule generation.",
      "Maintained zero balance drift with strict DECIMAL(12,2) database representation."
    ],
    links: {
      live: null,
      github: null,
      accessNote: "Private Client System · Commercial Enterprise NDA"
    }
  },
  {
    id: "inventory-management-system",
    slug: "inventory-management-system",
    altSlug: "universal-inventory-management-system",
    altSlugs: ["inventory-management", "universal-inventory-management-system"],
    title: "Inventory Management System",
    brandName: "UNIVERSAL INVENTORY SAAS",
    status: "In Progress",
    statusDetail: "In Progress (Active Engineering Sprints)",
    category: "ERP & Supply Chain Governance",
    domain: "Multi-Tenant Stock Management & Trade",
    year: "2024",
    client: "Multi-Tenant Enterprise Commerce Initiative",
    tagline: "Multi-Tenant Stock Governance, Immutable Movement Ledger & Trade Workflows",
    shortDescription:
      "A multi-tenant inventory platform with database-level tenant isolation, single-write-path movement ledger, multi-warehouse transfers, and decoupled trade pipelines.",
    projectsOverview:
      "An enterprise supply chain platform engineered for multi-tenant trade operations. It enforces database-level tenant isolation, single-write-path stock movement tracking, multi-warehouse transfers, and end-to-end procurement and sales pipelines without stock corruption.",
    coreCapabilities: [
      "Tenant-isolated schema architecture with composite foreign keys",
      "Single-write-path immutable stock movement ledger",
      "Multi-warehouse stock allocations & inter-facility transfers",
      "Procurement & sales trade pipelines (PO to invoice)"
    ],
    description:
      "A multi-tenant inventory and commerce platform engineered to serve diverse enterprise trade models with single-write-path stock governance, multi-warehouse transfers, purchasing, sales workflows, and database-level tenant isolation.",
    overview:
      "Designed as a universal inventory engine where a single codebase handles varied retail and wholesale business models (grocery, electronics, apparel, industrial hardware) via configuration rather than bespoke code paths. The platform treats inventory balance not as an editable number, but as the derived sum of an immutable, auditable movement ledger, ensuring complete traceability across procurement, multi-warehouse transfers, and customer deliveries.",
    problem:
      "Standard inventory software frequently allows direct updates to stock quantity columns, causing concurrency race conditions, untraceable shrinkage, and desynchronized stock balances. Furthermore, multi-tenant SaaS architectures often rely solely on query scopes, leaving data vulnerable to catastrophic cross-tenant leaks if a developer omits a where clause.",
    solution:
      "Architected a multi-tenant platform on Laravel 13 and PostgreSQL 16. Enforced database-level tenant isolation using composite foreign keys (business_id, id) across all tenant-owned tables. Restricted all inventory adjustments to a unified InventoryService write path that writes immutable rows to stock_movements. Built comprehensive purchasing (PO → Receipt → Bill) and sales (Quote → Order → Delivery → Invoice) pipelines.",
    engineeringApproach:
      "Engineered with strict domain-driven actions and services. Master entities use UUIDv7 keys for chronological sortability and distributed generation. Implemented a custom GrantGuard service preventing privilege escalation in RBAC. All monetary and quantity figures use numeric(18,4) to guarantee exact decimal handling for physical units (kg, liters, meters) without rounding decay.",
    systemArchitecture: {
      frontend: "React 19 SPA with TypeScript (strict), Vite, Tailwind CSS v4, TanStack Query, React Hook Form, and Zod validation schemas.",
      backend: "PHP 8.4 Laravel 13 modular REST API under /api/v1 with Sanctum SPA cookie authentication.",
      database: "PostgreSQL 16 with UUIDv7 application keys, tenant-composite foreign keys (TFK), and numeric(18,4) column types.",
      auth: "Laravel Sanctum cookie authentication with business context resolution middleware and custom GrantGuard privilege escalation checks.",
      api: "Versioned RESTful JSON API (/api/v1) with standardized ApiResponse envelopes and domain exception renderers.",
      storage: "Local filesystem storage in development, abstracting to S3-compatible / Cloudflare R2 object storage for production.",
      caching: "PostgreSQL indexed queries, Redis/database framework session and cache locks.",
      jobs: "Asynchronous queue workers for document sequence provisioning and tenant invitation dispatch.",
      deployment: "Dockerized PHP-FPM and PostgreSQL architecture with automated database migration phases."
    },
    coreModules: [
      {
        name: "Database-Level Multi-Tenancy",
        description: "Enforces business_id isolation at both middleware and PostgreSQL schema layers using composite foreign keys."
      },
      {
        name: "Immutable Stock Movement Ledger",
        description: "All stock additions, subtractions, write-offs, and transfers pass through InventoryService, recording unalterable movement rows."
      },
      {
        name: "Multi-Warehouse & In-Transit Transfers",
        description: "Supports inter-facility transfers utilizing designated in-transit virtual warehouses, transfer dispatches, receipts, and discrepancy tracking."
      },
      {
        name: "Configurable Catalog & Variant Engine",
        description: "Provides dynamic product attributes, units (with decimal allowance for weighted items), brands, categories, and automated SKU generation."
      },
      {
        name: "Procurement & Accounts Payable",
        description: "Full purchasing lifecycle: Supplier profiles, Purchase Orders, Goods Receipts (stock intake), Purchase Bills (financial liability), and payments."
      },
      {
        name: "Order Fulfillment & Accounts Receivable",
        description: "Sales workflow decoupling inventory from finance: Quotations, Sales Orders, Deliveries (stock deduction), Sales Invoices (financial posting), and receipts."
      }
    ],
    databaseIntegrity: {
      entities: "businesses, business_settings, warehouses, inventory, stock_movements, stock_transfers, products, product_variants, purchase_orders, sales_orders, sales_invoices.",
      relationships: "All tenant children enforce FOREIGN KEY (business_id, parent_id) REFERENCES parent (business_id, id), ensuring cross-tenant references are rejected by PostgreSQL.",
      invariants: "Stock balances are protected against direct SQL manipulation. Quantities and prices use numeric(18,4) precision.",
      precision: "UUIDv7 primary keys on all tables, providing time-ordered indexing and globally unique identifiers."
    },
    securityAccess: {
      authentication: "Sanctum SPA cookie authentication with CSRF protection and timing-safe login throttles.",
      authorization: "Granular RBAC with GrantGuard service preventing administrators from escalating permissions beyond their own assignments.",
      tenantBoundaries: "Dual-layer isolation: ResolveBusinessContext route middleware combined with composite database foreign keys.",
      auditLogging: "Centralized AuditLog service logging critical operational events, business switches, and role modifications."
    },
    highlights: [
      "Database-enforced tenant isolation via composite foreign keys (business_id, id)",
      "Single-write-path inventory engine with immutable stock_movements ledger",
      "Decoupled trade workflows separating physical deliveries from financial invoices",
      "UUIDv7 primary keys and numeric(18,4) precision for exact fractional quantities"
    ],
    features: [
      "Multi-Tenant Workspace Context with Safe Business Switching",
      "Immutable Stock Ledger Tracking Purchase, Sale, Transfer, and Write-Off",
      "Multi-Warehouse Transfers with In-Transit States and Discrepancy Audits",
      "Dynamic Product Variants & Decimal Unit Measurements (Kg, Litres, Metres)",
      "Purchasing Pipeline (Purchase Order → Goods Receipt → Purchase Bill)",
      "Sales Pipeline (Sales Order → Stock Delivery → Tax Invoice → Allocation)"
    ],
    tech: ["React 19", "TypeScript", "PHP Laravel 13", "PostgreSQL 16", "TanStack Query", "Tailwind CSS v4"],
    techStack: {
      frontend: ["React 19", "Vite", "TypeScript (strict)", "Tailwind CSS v4", "TanStack Query", "React Hook Form", "Zod", "Axios"],
      backend: ["PHP 8.4", "Laravel 13 REST API", "Sanctum Cookie Auth", "Larastan Static Analysis"],
      database: ["PostgreSQL 16", "UUIDv7 Keys", "Tenant Composite FKs", "numeric(18,4) Columns"],
      auth: ["Sanctum SPA Session Tokens", "Custom RBAC GrantGuard", "Business Context Middleware"],
      infrastructure: ["Docker", "PostgreSQL Database Engine", "Git Version Control"],
      testing: ["Pest PHP Feature Tests", "Vitest Component Tests", "Pint Code Style Formatter"]
    },
    color: "#10B981",
    featured: true,
    accentGlow: "rgba(16, 185, 129, 0.25)",
    metrics: [
      { label: "Tenancy Isolation", value: "Schema-Level", change: "Composite TFKs" },
      { label: "Stock Ledger", value: "Single Path", change: "Immutable Audit" },
      { label: "Primary Keys", value: "UUIDv7", change: "Time-Ordered" },
      { label: "Measurement", value: "Decimal Units", change: "numeric(18,4)" }
    ],
    tradeoffs: [
      {
        question: "Why enforce composite foreign keys (business_id, id) at the database level instead of standard Laravel query scopes?",
        answer: "Global query scopes in application ORMs provide logical isolation, but a single raw SQL query or missing scope by an engineer can expose one tenant's financial data to another. Enforcing FOREIGN KEY (business_id, parent_id) REFERENCES parent (business_id, id) makes cross-tenant linking physically impossible in PostgreSQL."
      },
      {
        question: "Why route all inventory mutations through an immutable movement ledger instead of directly updating stock quantity?",
        answer: "Direct column mutations create race conditions during simultaneous sales and make historical reconciliation impossible. With stock_movements, every stock change records the exact timestamp, user, reference document, and delta. The on-hand balance is continuously verifiable against the ledger."
      },
      {
        question: "Why separate Goods Receipts / Deliveries from Purchase Bills / Sales Invoices?",
        answer: "In enterprise commerce, goods frequently arrive before vendor invoices, and orders are often delivered in partial shipments before billing. Decoupling physical stock documents (goods receipt, delivery) from financial documents (bills, invoices) mirrors real-world supply chain workflows."
      }
    ],
    schemaSnippet: `-- Tenant Isolation via Composite Foreign Keys & Immutable Stock Movement Ledger
CREATE TABLE warehouses (
    id UUID PRIMARY KEY,
    business_id UUID NOT NULL,
    code VARCHAR(32) NOT NULL,
    name VARCHAR(128) NOT NULL,
    warehouse_type VARCHAR(32) DEFAULT 'standard',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uk_warehouse_code UNIQUE (business_id, code),
    CONSTRAINT uk_warehouse_tenant UNIQUE (business_id, id)
);

CREATE TABLE stock_movements (
    id UUID PRIMARY KEY,
    business_id UUID NOT NULL,
    warehouse_id UUID NOT NULL,
    product_variant_id UUID NOT NULL,
    movement_type VARCHAR(32) NOT NULL, -- 'purchase_receipt', 'sale_delivery', 'transfer_out', etc.
    quantity_delta NUMERIC(18, 4) NOT NULL,
    unit_cost NUMERIC(18, 4) NOT NULL,
    reference_document_type VARCHAR(64) NULL,
    reference_document_id UUID NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_movement_warehouse FOREIGN KEY (business_id, warehouse_id) 
        REFERENCES warehouses(business_id, id) ON DELETE RESTRICT,
    INDEX idx_tenant_variant (business_id, product_variant_id),
    INDEX idx_warehouse_created (warehouse_id, created_at)
);`,
    architectureFlow: [
      { step: "01", name: "Tenant Context", desc: "Incoming request authenticated; tenant resolved and validated via composite business middleware" },
      { step: "02", name: "Permission Guard", desc: "User capabilities checked via GrantGuard to ensure non-escalated execution rights" },
      { step: "03", name: "Inventory Service", desc: "Mutation routed strictly through InventoryService inside an atomic PostgreSQL transaction" },
      { step: "04", name: "Immutable Ledger", desc: "Delta written to stock_movements with timestamp, reference document UUID, and unit cost" },
      { step: "05", name: "Aggregate Sync", desc: "Warehouse on-hand stock aggregate updated with immediate consistency guarantee" }
    ],
    contributions: [
      "Authored comprehensive architectural specifications (ARCHITECTURE.md, DATABASE.md, and API.md).",
      "Designed PostgreSQL multi-tenant schema utilizing UUIDv7 keys and composite tenant foreign keys.",
      "Engineered core backend services in Laravel 13 including RBAC GrantGuard and InventoryService single-write paths.",
      "Constructed React 19 TypeScript feature modules with strict Zod validation schemas and TanStack Query data synchronization."
    ],
    results: [
      "Engineered foundational multi-tenant data architecture preventing cross-tenant leakage at the PostgreSQL layer.",
      "Eliminated race-condition stock corruption via unified InventoryService write path.",
      "Architected clean decoupling of physical logistics from accounting invoices."
    ],
    links: {
      live: null,
      github: null,
      accessNote: "Private Enterprise Repository · Active Development"
    }
  },
  {
    id: "school-erp",
    slug: "school-erp",
    altSlug: "school-management-system",
    title: "School ERP",
    brandName: "ACADEMIX / STUDY PORTAL",
    status: "Completed",
    statusDetail: "Completed (Academic & Institutional System)",
    category: "EdTech & Institutional Operations",
    domain: "Academic Administration & Campus Management",
    year: "2023",
    client: "Coaching Academy & Educational Institutions",
    tagline: "Role-Governed Academic Operations, Fee Accounting & Student Lifecycle Platform",
    description:
      "A comprehensive institutional school management ERP organizing student admissions, academic hierarchies, attendance tracking, examination evaluations, fee invoicing, and staff payroll under strict role-based access.",
    overview:
      "Engineered to modernize administrative and academic workflows for educational institutions, the platform unifies student registries, class and section assignments, faculty subject allocations, daily attendance, examination grading, fee collection, and institutional financial accounting into a cohesive web application. It enforces distinct operational boundaries between Super Admins, Principals, Faculty, Accountants, Students, and Parents.",
    problem:
      "Educational institutions struggle with disconnected manual registers, slow examination mark compilation, uncoordinated fee collection books, and communication breakdowns between faculty and parents. Furthermore, managing historical academic data across changing academic years often leads to corrupted records and loss of past student progress.",
    solution:
      "Architected a centralized School ERP in Laravel and React. Designed a normalized database schema spanning 36 core models that strictly isolates historical academic year records from persistent student identities. Integrated full fee invoice tracking, staff payroll generation, daily digital attendance, examination mark computation, and role-partitioned dashboard portals.",
    engineeringApproach:
      "Built as an API-first monolithic backend exposing structured endpoints under /api/v1/ grouped by administrative domain (Academic, Admission, Document, Finance, Guardian, HealthRecord, Staff, Student). Implemented role-aware middleware ensuring students and parents access only their own fee receipts and report cards, while faculty record marks exclusively for assigned subjects.",
    systemArchitecture: {
      frontend: "React SPA with TypeScript, Vite, Tailwind CSS, Lucide icons, and responsive institutional management dashboards.",
      backend: "PHP 8.2+ Laravel REST API with Laravel Sanctum token authentication and policy-based authorization.",
      database: "MySQL 8.0 (InnoDB) featuring 36 normalized relational tables with foreign key cascades and composite indexes.",
      auth: "Laravel Sanctum token authentication with multi-role access control (Super Admin, Head Master, Staff, Accountant, Student, Parent).",
      api: "Modular RESTful JSON endpoints grouped into V1 domain controllers for academic records, finance, exams, and communication.",
      storage: "Local file vault with secured access for student birth certificates, transfer certificates, and staff identity credentials.",
      caching: "Session caching and indexed lookups on academic year, class, and enrollment keys.",
      jobs: "Scheduled notifications for fee due dates, attendance alerts, and institutional circular broadcasts.",
      deployment: "Hosted institutional web server environment with isolated production database configurations."
    },
    coreModules: [
      {
        name: "Student Admissions & Document Vault",
        description: "Manages enrollment applications, admission approval, personal details, medical health records, and document attachments."
      },
      {
        name: "Academic Hierarchy & Course Allocations",
        description: "Coordinates academic years, classes, sections, subject catalogs, and faculty-to-class assignments."
      },
      {
        name: "Daily Digital Attendance Tracking",
        description: "Tracks daily student attendance by class section and staff clock-in/out records with absentee reporting."
      },
      {
        name: "Examination Management & Report Cards",
        description: "Schedules exams, records subject-wise marks, computes percentage grades, and produces student progress report cards."
      },
      {
        name: "Fee Accounting & Collection Engine",
        description: "Defines class fee structures, generates automated student fee invoices, logs partial/full payments, and issues receipts."
      },
      {
        name: "Staff Management & Payroll Processing",
        description: "Maintains faculty departments, document profiles, leave requests, and generates monthly salary payroll disbursements."
      }
    ],
    databaseIntegrity: {
      entities: "users, roles, permissions, academic_years, school_classes, sections, subjects, students, enrollments, attendances, exams, marks, fee_structures, fee_invoices, fee_payments, payrolls.",
      relationships: "Persistent student identities link to year-specific classes via intermediate enrollments, preserving historical grade records across academic transitions.",
      invariants: "Marks are constrained to maximum subject limits. Fee payments cannot exceed remaining invoice balances.",
      precision: "Fee invoices, payments, and payroll calculations utilize standard decimal types to prevent currency calculation errors."
    },
    securityAccess: {
      authentication: "Sanctum token authentication supporting concurrent sessions across varied user personas.",
      authorization: "Granular Role and Permission models controlling route access across 6 operational roles.",
      dataPartitioning: "Students and Parents access strictly scoped personal data; Teachers access only assigned classes and subjects.",
      auditTrail: "Tracks administrative operations including mark modifications, fee payments, and circular broadcasts."
    },
    highlights: [
      "Normalized 36-model relational architecture isolating historical academic years",
      "Comprehensive fee collection engine tracking partial payments and dues",
      "Integrated staff salary payroll processing and expense accounting",
      "Role-partitioned access across Super Admin, Faculty, Accountant, Student, and Parent"
    ],
    features: [
      "Student Lifecycle Management (Online Admission → Enrollment → Promotion)",
      "Academic Hierarchy Configuration (Years, Classes, Sections, Subjects)",
      "Daily Student & Staff Attendance Tracking with Absentee Records",
      "Examination Scheduling, Subject Mark Entries & Automated Report Cards",
      "Fee Invoicing, Partial Payment Logging & Printable Receipt Generation",
      "Staff Directory, Leave Request Approvals & Monthly Payroll Calculation"
    ],
    tech: ["React", "TypeScript", "PHP Laravel", "MySQL 8.0 (InnoDB)", "Laravel Sanctum", "Tailwind CSS"],
    techStack: {
      frontend: ["React", "TypeScript", "Vite", "Tailwind CSS", "Lucide React"],
      backend: ["PHP 8.2+", "Laravel 11/12 REST API", "Laravel Sanctum Auth", "Eloquent ORM"],
      database: ["MySQL 8.0 (InnoDB)", "36 Normalized Tables", "Foreign Key Integrity"],
      auth: ["Sanctum Tokens", "Role & Permission Policy Guards"],
      infrastructure: ["Apache Web Server", "Composer", "Git"],
      testing: ["PHPUnit Controller Tests", "Manual User Workflow Verification"]
    },
    color: "#3B82F6",
    featured: true,
    accentGlow: "rgba(59, 130, 246, 0.25)",
    metrics: [
      { label: "Data Architecture", value: "36 Models", change: "Normalized Schema" },
      { label: "User Roles", value: "6 Personas", change: "Isolated Scopes" },
      { label: "Academic History", value: "Year-Isolated", change: "Zero Data Loss" },
      { label: "Financial Engine", value: "Fee & Payroll", change: "Integrated Invoices" }
    ],
    tradeoffs: [
      {
        question: "Why separate persistent student identities from academic year enrollments?",
        answer: "If a student's class and section are stored directly on the 'students' row, promoting them to the next academic year overwrites past enrollment data, destroying historical report cards and attendance records. Introducing an intermediate 'enrollments' table preserves multi-year academic histories indefinitely."
      },
      {
        question: "Why integrate fee invoicing and payroll into the core school ERP rather than using an external accounting tool?",
        answer: "External tools require manual export/import of student rosters and staff attendance. Integrating fee invoices directly with class rosters and payroll with staff attendance records allows automatic invoice generation and exact attendance-based salary computations with zero reconciliation lag."
      },
      {
        question: "How are student and parent access rights guarded against unauthorized grade tampering?",
        answer: "Route-level authorization policies inspect the authenticated Sanctum token. Students and parents are restricted to read-only endpoints querying their specific student ID, while write access to marks and attendance requires verified staff tokens assigned to that specific class subject."
      }
    ],
    schemaSnippet: `-- Academic Year Enrollment & Examination Grading Schema
CREATE TABLE school_classes (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(64) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE sections (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    class_id BIGINT UNSIGNED NOT NULL,
    name VARCHAR(32) NOT NULL,
    CONSTRAINT fk_section_class FOREIGN KEY (class_id) REFERENCES school_classes(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE enrollments (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT UNSIGNED NOT NULL,
    academic_year_id BIGINT UNSIGNED NOT NULL,
    class_id BIGINT UNSIGNED NOT NULL,
    section_id BIGINT UNSIGNED NOT NULL,
    roll_number VARCHAR(32) NULL,
    status ENUM('active', 'promoted', 'transferred', 'graduated') DEFAULT 'active',
    CONSTRAINT fk_enroll_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    CONSTRAINT fk_enroll_year FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE RESTRICT,
    INDEX idx_student_year (student_id, academic_year_id)
) ENGINE=InnoDB;

CREATE TABLE marks (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    exam_id BIGINT UNSIGNED NOT NULL,
    student_id BIGINT UNSIGNED NOT NULL,
    subject_id BIGINT UNSIGNED NOT NULL,
    marks_obtained DECIMAL(5, 2) NOT NULL,
    max_marks DECIMAL(5, 2) NOT NULL,
    remarks VARCHAR(255) NULL,
    CONSTRAINT fk_marks_exam FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE,
    CONSTRAINT fk_marks_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    INDEX idx_exam_student (exam_id, student_id)
) ENGINE=InnoDB;`,
    architectureFlow: [
      { step: "01", name: "Student Enrollment", desc: "Admission approved; student assigned to academic year, class, and section enrollment" },
      { step: "02", name: "Daily Operations", desc: "Faculty logs digital attendance; student absences trigger immediate status updates" },
      { step: "03", name: "Fee Invoicing", desc: "Fee invoices generated per class fee structure; payments logged with partial balance tracking" },
      { step: "04", name: "Examination Entry", desc: "Faculty inputs subject marks; grade thresholds and percentage rankings automatically evaluated" },
      { step: "05", name: "Portal Consumption", desc: "Parents and students view filtered report cards, fee dues, and school circulars via scoped API" }
    ],
    contributions: [
      "Designed and implemented the 36-model relational schema in Laravel migrations across academic, financial, and HR domains.",
      "Developed domain REST controllers under app/Http/Controllers/Api/V1 for student, staff, fee, and exam modules.",
      "Implemented policy-based authorization enforcing strict access barriers between administrators, faculty, and guardians.",
      "Built the responsive React and TypeScript administrative dashboard interface."
    ],
    results: [
      "Engineered comprehensive institutional administrative platform successfully verified across all 6 operational roles.",
      "Protected multi-year academic records against overwrite corruption via intermediate enrollment tables.",
      "Automated class fee invoicing and receipt tracking with zero calculation drift."
    ],
    links: {
      live: null,
      github: null,
      accessNote: "Institutional System · Private Codebase"
    }
  },
  {
    id: "tally-tax",
    slug: "tally-tax",
    altSlug: "tallytax",
    title: "Tally Tax",
    brandName: "TALLY TAX",
    status: "Completed",
    statusDetail: "Completed (315 / 315 Pytest Suites Passed · Audited Remediation)",
    category: "FinTech & Statutory Tax Compliance",
    domain: "Double-Entry Accounting & Statutory Tax Compliance",
    year: "2024",
    client: "Enterprise Accounting & Tax Compliance Firm",
    tagline: "Double-Entry Accounting Engine, GST/TDS Filing & CA Audit Platform",
    description:
      "A modular accounting and tax platform implementing double-entry general ledger invariants, automated invoice posting, GSTR-1/3B filing preparation, GSTR-2B reconciliation, statutory TDS computations, and CA audit workflows.",
    overview:
      "Engineered to satisfy stringent Indian accounting and taxation regulations, Tally Tax operates as a full-featured financial ERP and compliance hub. It pairs an asynchronous double-entry bookkeeping core (where debits strictly equal credits) with dedicated engines for Goods and Services Tax (GST), Tax Deducted at Source (TDS), multi-format bank statement reconciliation, and statutory Income Tax computations (including marginal relief). All features are validated by a comprehensive suite of 315 automated pytest tests.",
    problem:
      "Legacy desktop accounting software is plagued by license locks, lack of multi-branch cloud accessibility, and disconnected tax calculation spreadsheets. Disjointed invoicing and general ledgers often result in out-of-balance trial balances, duplicate tax computations, and painful manual reconciliation during statutory audits.",
    solution:
      "Architected an enterprise modular monolith in Python FastAPI and PostgreSQL 16. Implemented automated double-entry invoice posting with automatic reversing entries on cancellation, partitioned business income calculations to eliminate revenue double-counting, engineered statutory GST (GSTR-1, GSTR-3B, GSTR-2B reconciliation) and TDS pipelines, automated compliance task sweeps via background scheduling, and built a universal multi-section XLSX/CSV export engine.",
    engineeringApproach:
      "Constructed on FastAPI with async SQLAlchemy 2.0 and Alembic migrations. Strict tenant isolation (company_id) is enforced across every query. Every monetary balance uses Python Decimal and database NUMERIC types. Implemented an asynchronous background compliance scheduler within the FastAPI lifespan to sweep overdue tasks and deduplicate alerts without blocking HTTP worker threads.",
    systemArchitecture: {
      frontend: "React 18 SPA with TypeScript, Vite, Tailwind CSS, TanStack Query, and React Hook Form (20 pages refactored to strict Rule of Hooks compliance).",
      backend: "Python 3.12 with FastAPI 0.115, async SQLAlchemy 2.0 ORM, and Pydantic v2 data validation schemas.",
      database: "PostgreSQL 16 with asyncpg driver, Alembic migration management, and strict company_id foreign key tenant boundaries.",
      auth: "JWT (python-jose) with Argon2-cffi password hashing and strict production fail-fast configuration checks on startup.",
      api: "Modular REST API endpoints for accounting, GST returns, TDS transactions, bank reconciliation, CA audits, and report exports.",
      storage: "Secure document storage service with SHA-256 metadata hashing and versioning for audit evidence.",
      caching: "Async SQLAlchemy session caching and indexed PostgreSQL query planning.",
      jobs: "FastAPI lifespan background scheduler running periodic overdue compliance sweeps across active companies.",
      deployment: "Docker Compose with multi-container FastAPI, PostgreSQL 16, and Nginx reverse proxy configuration."
    },
    coreModules: [
      {
        name: "Double-Entry General Ledger Core",
        description: "Enforces mathematical balancing invariants (Debits == Credits); features automated invoice posting service to AR/AP/Tax ledgers and clean reversal on cancellation."
      },
      {
        name: "GST Determination & Return Engine",
        description: "Evaluates intra-state vs inter-state supply, RCM, SEZ, and exports (GSTR-1 Table 6); compiles GSTR-3B summaries; performs automated GSTR-2B reconciliation against purchase registers."
      },
      {
        name: "TDS Compliance Engine",
        description: "Manages deductors and deductees with statutory PAN/TAN validation; calculates TDS across sections (194C, 194J, etc.); manages challan allocations and quarterly return generation."
      },
      {
        name: "Multi-Format Bank Reconciliation",
        description: "Parses bank statements in CSV, MT940, and OFX formats; provides automated rule-based matching and manual partial allocation against ledger entries."
      },
      {
        name: "Income Tax & Marginal Relief Engine",
        description: "Calculates taxable income across all 5 heads of income; evaluates Section 87A rebate and statutory marginal relief to prevent tax increases from exceeding threshold excesses."
      },
      {
        name: "CA Audit Workflow & Evidence Vault",
        description: "Coordinates audit engagements, standardized verification checklists, audit sampling, findings management, and multi-tier sign-offs."
      },
      {
        name: "Automated Compliance Scheduler",
        description: "Background scheduler via FastAPI lifespan periodically sweeping overdue tasks, logging audit events, and dispatching deduplicated notifications."
      },
      {
        name: "Universal Report Exporter",
        description: "Centralized export utility generating CSV and multi-section styled XLSX workbooks for Trial Balance, Sales/Purchase Registers, and GST/TDS filings."
      }
    ],
    databaseIntegrity: {
      entities: "companies, financial_years, chart_of_accounts, journal_entries, journal_lines, sales_invoices, purchase_invoices, gst_returns, tds_transactions, bank_statements, compliance_tasks, audit_engagements.",
      relationships: "Every entity enforces company_id foreign key scoping; journal_lines are tightly coupled to parent journal_entries with composite balancing assertions.",
      invariants: "SUM(debits) must equal SUM(credits) on every committed journal entry. Cancelled invoices generate balanced reversing journal entries.",
      precision: "All financial figures strictly utilize Decimal / NUMERIC(14,2) to eliminate floating-point imprecision."
    },
    securityAccess: {
      authentication: "Bearer JWT with Argon2 password hashing; startup validation halts boot in production if default secret keys are detected.",
      authorization: "Granular RBAC matrix enforcing permissions for SuperAdmin, Company Admin, Accountant, and Auditor roles.",
      tenantIsolation: "Every database query and service action validates company_id to prevent multi-tenant data contamination.",
      auditLogging: "Centralized audit logging recording every compliance transition, invoice posting, and tax override."
    },
    highlights: [
      "315 automated pytest integration and unit test suites passing at 100%",
      "Double-entry invoice auto-posting with automatic reversing entries on cancellation",
      "Statutory Income Tax marginal relief calculation engine preventing threshold jumps",
      "Automated GSTR-2B reconciliation against purchase registers with JSON/Excel ingestion"
    ],
    features: [
      "Chart of Accounts & Mathematical Double-Entry Journal Balancing",
      "Automated Invoice Posting to AR/AP, Sales/Purchase, and Tax Ledgers",
      "GSTR-1, GSTR-3B Generation & Automated GSTR-2B Inward Reconciliation",
      "TDS Computation Engine with Section Thresholds & Challan Allocations",
      "Bank Statement Parser (CSV, MT940, OFX) with Auto-Match Engine",
      "Statutory Marginal Relief Calculator for Indian Surcharge Thresholds",
      "CA Audit Workflow Engine with Checklist Verification & Sampling",
      "Universal Report Exporter for Multi-Tab Styled XLSX and CSV Files"
    ],
    tech: ["Python 3.12", "FastAPI", "PostgreSQL 16", "SQLAlchemy 2.0", "React 18", "TypeScript", "Pytest"],
    techStack: {
      frontend: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "TanStack Query", "React Hook Form"],
      backend: ["Python 3.12", "FastAPI 0.115", "SQLAlchemy 2.0 (Async)", "Alembic", "Pydantic v2", "Openpyxl"],
      database: ["PostgreSQL 16", "asyncpg driver", "NUMERIC(14,2) Decimal Math"],
      auth: ["JWT (python-jose)", "Argon2-cffi", "Production Secret Validation Guard"],
      infrastructure: ["Docker Compose", "Uvicorn ASGI", "Git"],
      testing: ["Pytest 8.3", "pytest-asyncio", "HTTPX Mock Client", "315 Verified Tests"]
    },
    color: "#8B5CF6",
    featured: true,
    accentGlow: "rgba(139, 92, 246, 0.25)",
    metrics: [
      { label: "Automated Tests", value: "315 / 315", change: "100% Pass Rate" },
      { label: "Ledger Invariant", value: "Debits == Credits", change: "Mathematical Proof" },
      { label: "Reconciliation", value: "GSTR-2B Ingest", change: "JSON / XLSX" },
      { label: "Tax Precision", value: "Marginal Relief", change: "Statutory Surcharge" }
    ],
    tradeoffs: [
      {
        question: "How was the revenue double-counting dilemma resolved when auto-posting invoice journal entries?",
        answer: "When InvoicePostingService automatically posted invoices into balanced journal entries, BusinessIncomeCalculationService aggregated both sales invoices and journal lines, creating duplicate revenue. Rather than disabling auto-posting, the calculation service was partitioned to exclude journal lines tagged with source_reference='sales_invoice%' while preserving manual journal adjustments."
      },
      {
        question: "Why build a statutory marginal relief engine in the Income Tax calculator?",
        answer: "Under Indian Income Tax rules, crossing surcharge thresholds (e.g. ₹50L or ₹1Cr) introduces a percentage surcharge on total tax that can exceed the incremental income earned above the threshold. Implementing compute_marginal_relief() caps total tax liability to the tax at the threshold plus excess income, ensuring statutory compliance."
      },
      {
        question: "Why use FastAPI lifespan for the compliance overdue task scheduler instead of external cron?",
        answer: "External crons require external credential management and HTTP ingress authentication. Embedding the compliance scheduler in the FastAPI lifespan allows safe, in-process periodic sweeps across all active companies using existing async database session pools with zero external network overhead."
      }
    ],
    schemaSnippet: `-- Double-Entry Journal Entry and Balanced Lines Schema
CREATE TABLE journal_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL,
    entry_number VARCHAR(64) NOT NULL,
    entry_date DATE NOT NULL,
    narration TEXT NOT NULL,
    source_reference VARCHAR(128) NULL, -- e.g. 'sales_invoice:INV-001'
    is_posted BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uk_company_entry UNIQUE (company_id, entry_number),
    CONSTRAINT fk_entry_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);

CREATE TABLE journal_lines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    journal_entry_id UUID NOT NULL,
    account_id UUID NOT NULL,
    debit_amount NUMERIC(14, 2) DEFAULT 0.00,
    credit_amount NUMERIC(14, 2) DEFAULT 0.00,
    CONSTRAINT fk_line_entry FOREIGN KEY (journal_entry_id) REFERENCES journal_entries(id) ON DELETE CASCADE,
    CONSTRAINT fk_line_account FOREIGN KEY (account_id) REFERENCES chart_of_accounts(id) ON DELETE RESTRICT,
    CONSTRAINT chk_positive_amounts CHECK (debit_amount >= 0 AND credit_amount >= 0),
    CONSTRAINT chk_debit_or_credit CHECK (
        (debit_amount > 0 AND credit_amount = 0) OR 
        (credit_amount > 0 AND debit_amount = 0)
    )
);`,
    architectureFlow: [
      { step: "01", name: "Invoice Authorization", desc: "Sales/Purchase invoice approved; validated against active company GSTIN and tax profiles" },
      { step: "02", name: "Auto-Posting Service", desc: "InvoicePostingService constructs balanced journal entry (AR/AP, Sales/Expense, Tax ledgers)" },
      { step: "03", name: "Double-Entry Invariant", desc: "Atomic commit guarantees debits equal credits; reversing entries generated on cancellation" },
      { step: "04", name: "Statutory Processing", desc: "Tax lines ingested by GST engine (GSTR-1 Table 6/GSTR-3B) and TDS threshold monitors" },
      { step: "05", name: "Compliance Sweep", desc: "FastAPI lifespan scheduler sweeps overdue tax obligations and prepares multi-tab XLSX exports" }
    ],
    contributions: [
      "Engineered the double-entry InvoicePostingService automating balanced journal creation and reversals on cancellation.",
      "Implemented the statutory Income Tax marginal relief calculation engine in income_tax_calculator.py.",
      "Developed the background compliance task scheduler in FastAPI lifespan for automated overdue sweeps.",
      "Architected the universal export engine in app.utils.export producing multi-tab styled XLSX workbooks and CSVs.",
      "Refactored 20 React frontend page components to adhere strictly to React Rules of Hooks.",
      "Maintained and validated 100% test coverage across 315 pytest test cases."
    ],
    results: [
      "Passed all 315 automated pytest integration and unit tests across 30 test suites with zero failures.",
      "Successfully audited and remediated critical frontend hook lifecycle and double-counting bugs.",
      "Engineered automated export and statutory tax compliance pipelines verified against Indian GST and TDS rules."
    ],
    links: {
      live: null,
      github: null,
      accessNote: "Proprietary FinTech System · Commercial Source Code Restricted"
    }
  },
  {
    id: "catering-service-platform",
    slug: "catering-service-platform",
    altSlug: "catering-job-platform",
    title: "Catering Service Platform",
    brandName: "PLATED / CATERFLOW",
    status: "Completed",
    statusDetail: "Completed (Private Enterprise SaaS · Commercial Deployment)",
    category: "Hospitality & Workforce Operations",
    domain: "Catering Event Management & Logistics",
    year: "2024",
    client: "Hospitality, Banquets & Catering Operations Network",
    tagline: "Event Lifecycle State Machine, Dynamic Menu Pricing & Workforce Coordination",
    description:
      "A multi-tenant catering operations SaaS coordinating client event inquiries, dynamic menu pricing, interactive quotations, staff scheduling with conflict prevention, on-site attendance, and invoicing.",
    overview:
      "Engineered to resolve the logistical chaos of high-volume catering and banquet operations, Plated serves as an end-to-end event management platform. It unifies client booking inquiries, automated menu package pricing, quotation negotiation, staff task delegation, attendance tracking, and multi-stage payment logging into an event lifecycle state machine. The system provides three dedicated portal interfaces: Admin, Catering Company Owner/Manager, and Client Self-Serve.",
    problem:
      "Catering companies struggle with manual telephone booking coordination, double-booking skilled staff across overlapping events, desynchronized quotation revisions, and delayed deposit collections. Without an event lifecycle state machine, changes to menu packages or guest counts cause costly inventory waste and billing disputes.",
    solution:
      "Architected a multi-tenant platform on Python FastAPI and PostgreSQL. Implemented a deterministic event lifecycle state machine (enquiry → quotation_sent → awaiting_approval → advance_pending → confirmed → preparation → in_progress → completed) with automatic cascading transitions. Engineered staff scheduling conflict detection, dynamic per-guest menu pricing, gateway-agnostic payment tracking, and in-app event collaboration.",
    engineeringApproach:
      "Constructed with FastAPI, async SQLAlchemy ORM, and Alembic migrations. Uses a unified company_user model governed by 49 granular permission keys across 17 modules, eliminating rigid hardcoded roles. Every state transition in an event's lifecycle writes an immutable audit record to event_status_history, driving timeline visualizers and notification dispatchers.",
    systemArchitecture: {
      frontend: "React 18 SPA with Vite, React Router, TanStack Query, Tailwind CSS, and Recharts analytics.",
      backend: "Python FastAPI modular REST API with SQLAlchemy ORM, Alembic migrations, and Pydantic v2 schemas.",
      database: "PostgreSQL with normalized schemas for events, menus, quotations, staff tasks, invoices, payments, and audit logs.",
      auth: "JWT (python-jose) with bcrypt password hashing; unified company_user identity with 49 permission keys.",
      api: "Resource-based RESTful API with distinct routers for platform administration, company management, and client self-serve ('me_*').",
      storage: "Swappable StorageBackend interface (local disk in development, scalable S3-compatible cloud storage in production).",
      caching: "SQLAlchemy session caching and indexed queries on company_id, event_date, and status.",
      jobs: "Event state machine listeners triggering in-app notifications and timeline status updates.",
      deployment: "Uvicorn ASGI runner with Docker containerization and reverse proxy routing."
    },
    coreModules: [
      {
        name: "Event Lifecycle State Machine",
        description: "Enforces strict progression from inquiry to completion; client quotation acceptance automatically moves events to advance_pending, while deposit payments auto-confirm bookings."
      },
      {
        name: "Dynamic Menu & Package Pricing Engine",
        description: "Configures menu items, dietary tags, and catering packages with automated per-guest and flat-rate pricing based on real-time guest counts."
      },
      {
        name: "Interactive Quotation Workflow",
        description: "Generates itemized quotations sent directly to client portals for online review, acceptance, or rejection with feedback."
      },
      {
        name: "Staff Scheduling & Conflict Detection",
        description: "Assigns head chefs, sous chefs, and service crew to events with automated conflict detection preventing double-booking across overlapping time slots."
      },
      {
        name: "Task Delegation & Attendance Tracking",
        description: "Provides mobile-friendly 'today's work' views for service staff, event-specific task checklists, and check-in/out attendance logging."
      },
      {
        name: "Invoicing & Payment Milestone Ledger",
        description: "Generates tax invoices and records multi-stage payments (advance deposit, intermediate payment, final balance) with gateway-agnostic architecture."
      },
      {
        name: "Event Collaboration & Messaging",
        description: "Event-scoped messaging threads between caterer and client, notification centers, and post-event customer feedback rating."
      },
      {
        name: "Kitchen Inventory & Low-Stock Alerts",
        description: "Tracks raw material and equipment inventory with customizable minimum thresholds and low-stock warning indicators."
      }
    ],
    databaseIntegrity: {
      entities: "companies, users, company_users, permissions, events, event_status_history, menus, menu_items, packages, quotations, staff_assignments, tasks, attendances, invoices, payments, inventory_items.",
      relationships: "All tenant resources enforce company_id scoping; event_status_history and quotations are tightly coupled to events.",
      invariants: "Events cannot transition to 'confirmed' without satisfying advance payment requirements. Staff cannot be assigned to overlapping active events.",
      precision: "Prices, tax rates, and payments utilize exact decimal figures to avoid rounding discrepancies in invoices."
    },
    securityAccess: {
      authentication: "Bearer JWT tokens with bcrypt password hashing and token expiration guards.",
      authorization: "Granular RBAC governing 49 permission keys across 17 modules, allowing custom permission sets per employee.",
      portalSeparation: "Distinct portal shells for Admin, Company Management, and Client Self-Serve with dedicated route guards.",
      auditLogging: "Full platform and company-scoped audit logging recording every event transition and invoice modification."
    },
    highlights: [
      "Event lifecycle state machine with automated cascading status transitions",
      "Staff scheduling engine with automated double-booking conflict detection",
      "Granular RBAC with 49 permission keys across 17 operational modules",
      "Three distinct user portals: Admin, Company Operations, and Client Self-Serve"
    ],
    features: [
      "Client Event Booking & Online Inquiries with Timeline Tracking",
      "Automated Menu Package Pricing per Guest with Dietary Tagging",
      "Quotation Generation, Online Client Acceptance & Status Sync",
      "Staff Assignment Engine with Overlapping Schedule Conflict Checks",
      "Mobile-Friendly Staff Task View & Attendance Check-In/Out",
      "Milestone Invoicing & Gateway-Agnostic Payment Tracking",
      "Event-Scoped Client Messaging & Post-Event Feedback Ratings",
      "Kitchen Inventory Tracking with Automated Low-Stock Warnings"
    ],
    tech: ["Python FastAPI", "PostgreSQL", "SQLAlchemy", "React 18", "TanStack Query", "Tailwind CSS"],
    techStack: {
      frontend: ["React 18", "Vite", "React Router", "TanStack Query", "Tailwind CSS", "Recharts"],
      backend: ["Python 3.11+", "FastAPI", "SQLAlchemy ORM", "Alembic", "Pydantic v2"],
      database: ["PostgreSQL", "Normalized Relational Schemas", "Foreign Key Integrity"],
      auth: ["JWT (python-jose)", "Bcrypt (passlib)", "49 Granular RBAC Permissions"],
      infrastructure: ["Uvicorn ASGI", "Docker", "Swappable StorageBackend"],
      testing: ["FastAPI TestClient Verification", "Manual End-to-End Workflow Validation"]
    },
    color: "#6366F1",
    featured: true,
    accentGlow: "rgba(99, 102, 241, 0.25)",
    metrics: [
      { label: "Lifecycle Engine", value: "8-State", change: "State Machine" },
      { label: "RBAC Granularity", value: "49 Keys", change: "17 Modules" },
      { label: "Conflict Prevention", value: "Automated", change: "Zero Double-Booking" },
      { label: "Portal Ecosystem", value: "3 Portals", change: "Admin / Co / Client" }
    ],
    tradeoffs: [
      {
        question: "Why use an event state machine with automated cascading transitions instead of freeform status fields?",
        answer: "Catering workflows involve interdependent logistics: food preparation cannot begin without an advance payment, and staff shouldn't be scheduled for unaccepted quotes. The state machine enforces that sending a quote auto-advances the event to 'awaiting_approval', client acceptance advances it to 'advance_pending', and recording an advance deposit auto-confirms it. Every state change is immutably logged to 'event_status_history'."
      },
      {
        question: "Why implement staff scheduling conflict detection at the backend query level?",
        answer: "During busy weekend wedding peaks, managers coordinating multiple banquets risk double-booking senior chefs or service crew. The backend validates existing staff assignments across overlapping time windows before permitting assignment, eliminating on-site staffing crises."
      },
      {
        question: "Why decouple role permissions into 49 granular keys on a unified company_user model?",
        answer: "In catering operations, job responsibilities vary widely across companies: a Head Chef at one banquet may need menu and inventory editing rights, while at another they only view assigned tasks. The 49-permission matrix allows company owners to customize access per employee without restructuring backend roles."
      }
    ],
    schemaSnippet: `-- Catering Event Lifecycle State Machine & Staff Scheduling Schema
CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL,
    client_id UUID NOT NULL,
    title VARCHAR(128) NOT NULL,
    event_type VARCHAR(64) NOT NULL,
    guest_count INT NOT NULL,
    event_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    venue_address TEXT NOT NULL,
    status VARCHAR(32) NOT NULL DEFAULT 'enquiry', -- enquiry -> quotation_sent -> awaiting_approval -> advance_pending -> confirmed -> preparation -> in_progress -> completed
    advance_payment_required NUMERIC(10, 2) DEFAULT 0.00,
    advance_payment_received NUMERIC(10, 2) DEFAULT 0.00,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_event_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    INDEX idx_company_date (company_id, event_date, status)
);

CREATE TABLE event_staff_assignments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id UUID NOT NULL,
    company_user_id UUID NOT NULL,
    role_title VARCHAR(64) NOT NULL,
    assigned_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_staff_event FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
    CONSTRAINT uk_event_user UNIQUE (event_id, company_user_id)
);

CREATE TABLE event_status_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id UUID NOT NULL,
    from_status VARCHAR(32) NOT NULL,
    to_status VARCHAR(32) NOT NULL,
    changed_by_user_id UUID NULL,
    notes TEXT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_history_event FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE
);`,
    architectureFlow: [
      { step: "01", name: "Inquiry Submission", desc: "Client inputs event requirements, guest count, venue, and date via self-serve portal" },
      { step: "02", name: "Dynamic Quotation", desc: "Caterer selects menu package; pricing engine computes per-guest totals and dispatches quote" },
      { step: "03", name: "Client Acceptance", desc: "Client accepts quotation; event state advances to advance_pending with deposit requirement" },
      { step: "04", name: "Staff Allocation", desc: "Caterer assigns kitchen and service crew; backend validates against overlapping event schedules" },
      { step: "05", name: "Execution & Invoicing", desc: "Staff tracks tasks and attendance on-site; final invoice settled with post-event feedback" }
    ],
    contributions: [
      "Designed and implemented the multi-tenant FastAPI backend architecture, SQLAlchemy ORM models, and Alembic migrations.",
      "Engineered the 49-permission RBAC matrix and event lifecycle state machine with automated cascading transitions.",
      "Implemented backend query logic for staff scheduling conflict detection across overlapping event timeframes.",
      "Constructed the multi-portal React frontend architecture separating Admin, Company, and Client views using TanStack Query."
    ],
    results: [
      "Delivered complete multi-tenant catering operations platform across 3 distinct user portals.",
      "Eliminated staff double-booking errors via automated backend conflict detection.",
      "Streamlined booking and quotation turnaround with an automated 8-stage event state machine."
    ],
    links: {
      live: null,
      github: null,
      accessNote: "Commercial Enterprise Platform · Private Deployment"
    }
  }
];
