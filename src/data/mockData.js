export const navigation = [
  { id: "dashboard", label: "Dashboard", icon: "dashboard" },
  { id: "projects", label: "Program & Projects", icon: "projects" },
  { id: "production", label: "Production", icon: "production" },
  { id: "quality", label: "Quality & Compliance", icon: "quality" },
  { id: "supply", label: "Supply Chain", icon: "supply" },
  { id: "service", label: "After-Sales Service", icon: "service" },
  { id: "collaboration", label: "Collaboration", icon: "collaboration" },
];

export const roles = [
  "Admin",
  "Customer Engineering",
  "Supply Chain",
  "Quality Manager",
  "Program Manager",
  "Production Manager",
  "Manufacturing Ops",
  "Logistics",
  "Customer Success",
];

export const stats = [
  {
    title: "Active Programs",
    value: "24",
    change: "+12.5%",
    description: "Compared to last month",
    color: "blue",
  },
  {
    title: "Production Output",
    value: "12,840",
    change: "+8.2%",
    description: "Units produced this month",
    color: "green",
  },
  {
    title: "Quality Rate",
    value: "98.4%",
    change: "+2.4%",
    description: "Inspection performance",
    color: "purple",
  },
  {
    title: "Open Issues",
    value: "18",
    change: "-4.5%",
    description: "Pending issues",
    color: "orange",
  },
];

export const productionData = [
  { day: "Mon", planned: 1800, actual: 1650 },
  { day: "Tue", planned: 2000, actual: 1920 },
  { day: "Wed", planned: 1900, actual: 1850 },
  { day: "Thu", planned: 2200, actual: 2100 },
  { day: "Fri", planned: 2100, actual: 2050 },
  { day: "Sat", planned: 1700, actual: 1600 },
  { day: "Sun", planned: 1200, actual: 1150 },
];

export const qualityData = [
  { name: "Passed", value: 84 },
  { name: "Rework", value: 10 },
  { name: "Rejected", value: 6 },
];

export const projects = [
  {
    id: "PRJ-001",
    name: "EV Battery Manufacturing",
    stage: "NPI",
    owner: "Arjun Kumar",
    progress: 85,
    status: "On Track",
    due: "12 Jan 2027",
  },
  {
    id: "PRJ-002",
    name: "Industrial Motor Assembly",
    stage: "Production",
    owner: "Priya Sharma",
    progress: 62,
    status: "At Risk",
    due: "18 Jan 2027",
  },
  {
    id: "PRJ-003",
    name: "Smart Sensor Development",
    stage: "R&D",
    owner: "Rahul Reddy",
    progress: 45,
    status: "On Track",
    due: "25 Jan 2027",
  },
  {
    id: "PRJ-004",
    name: "Hydraulic Pump System",
    stage: "NPI",
    owner: "Sneha Rao",
    progress: 30,
    status: "Delayed",
    due: "30 Jan 2027",
  },
];

export const productionOrders = [
  {
    id: "WO-1024",
    product: "Electric Motor X200",
    line: "Assembly Line A",
    planned: 1200,
    actual: 1100,
    yield: "98.5%",
    status: "In Progress",
  },
  {
    id: "WO-1025",
    product: "Industrial Pump P50",
    line: "Assembly Line B",
    planned: 900,
    actual: 900,
    yield: "99.2%",
    status: "Completed",
  },
  {
    id: "WO-1026",
    product: "Smart Sensor S10",
    line: "Assembly Line C",
    planned: 1500,
    actual: 1200,
    yield: "96.8%",
    status: "In Progress",
  },
];

export const qualityIssues = [
  {
    id: "NCR-1001",
    title: "Surface defect detected",
    department: "Production",
    severity: "High",
    owner: "Kiran",
    status: "Open",
  },
  {
    id: "NCR-1002",
    title: "Dimension tolerance issue",
    department: "Quality",
    severity: "Medium",
    owner: "Anjali",
    status: "In Review",
  },
  {
    id: "NCR-1003",
    title: "Material inspection failure",
    department: "Supply Chain",
    severity: "High",
    owner: "Vikram",
    status: "Open",
  },
];

export const purchaseOrders = [
  {
    id: "PO-5001",
    supplier: "ABC Components",
    material: "Steel Sheets",
    quantity: "5000 KG",
    delivery: "05 Jan 2027",
    status: "In Transit",
  },
  {
    id: "PO-5002",
    supplier: "Global Electronics",
    material: "Sensor Modules",
    quantity: "2000 Units",
    delivery: "08 Jan 2027",
    status: "Pending",
  },
  {
    id: "PO-5003",
    supplier: "Prime Materials",
    material: "Copper Wire",
    quantity: "1500 KG",
    delivery: "10 Jan 2027",
    status: "Delivered",
  },
];

export const serviceRequests = [
  {
    id: "RMA-2001",
    customer: "Tech Solutions Ltd",
    product: "Motor X200",
    issue: "Motor overheating",
    priority: "High",
    status: "Open",
  },
  {
    id: "RMA-2002",
    customer: "Global Industries",
    product: "Pump P50",
    issue: "Unusual vibration",
    priority: "Medium",
    status: "In Progress",
  },
  {
    id: "RMA-2003",
    customer: "ABC Manufacturing",
    product: "Sensor S10",
    issue: "Sensor calibration",
    priority: "Low",
    status: "Resolved",
  },
];

export const documents = [
  {
    id: "DOC-001",
    name: "ISO 9001 Quality Manual",
    type: "Compliance",
    owner: "Quality Team",
    version: "V2.1",
    status: "Approved",
  },
  {
    id: "DOC-002",
    name: "EV Battery BOM",
    type: "Engineering",
    owner: "Engineering",
    version: "V1.4",
    status: "Under Review",
  },
  {
    id: "DOC-003",
    name: "Production SOP",
    type: "Operations",
    owner: "Operations Team",
    version: "V3.0",
    status: "Approved",
  },
];

export const notifications = [
  {
    title: "Quality Alert",
    message: "New NCR raised for Assembly Line A.",
    time: "10 minutes ago",
  },
  {
    title: "Purchase Order Update",
    message: "PO-5001 shipment is in transit.",
    time: "30 minutes ago",
  },
  {
    title: "Project Milestone",
    message: "EV Battery project reached 85%.",
    time: "1 hour ago",
  },
];

export const moduleConfig = {
  projects: {
    title: "Program & Project Tracking",
    subtitle: "Monitor programs from R&D to NPI and production.",
    description: "Track engineering milestones, BOM, owners and project health.",
    records: projects,
    columns: ["id", "name", "stage", "owner", "progress", "status", "due"],
    labels: ["Project ID", "Project Name", "Stage", "Owner", "Progress", "Status", "Due Date"],
    metrics: [
      ["Active Programs", "24"],
      ["On Track", "18"],
      ["At Risk", "04"],
      ["Delayed", "02"],
    ],
  },

  production: {
    title: "Production Visibility",
    subtitle: "Monitor manufacturing operations and production performance.",
    description: "Track work orders, output, yield and production lines.",
    records: productionOrders,
    columns: ["id", "product", "line", "planned", "actual", "yield", "status"],
    labels: ["Work Order", "Product", "Production Line", "Planned", "Actual", "Yield", "Status"],
    metrics: [
      ["Active Work Orders", "32"],
      ["Units Produced", "12,840"],
      ["Average Yield", "98.4%"],
      ["Production Lines", "08"],
    ],
  },

  quality: {
    title: "Quality & Compliance",
    subtitle: "Manage quality issues, inspections and compliance documents.",
    description: "Track NCR, CAPA, audits and quality performance.",
    records: qualityIssues,
    columns: ["id", "title", "department", "severity", "owner", "status"],
    labels: ["Issue ID", "Issue", "Department", "Severity", "Owner", "Status"],
    metrics: [
      ["Open NCRs", "12"],
      ["CAPA Actions", "08"],
      ["Audit Compliance", "98%"],
      ["Pending Reviews", "05"],
    ],
  },

  supply: {
    title: "Supply Chain & Materials",
    subtitle: "Monitor suppliers, inventory and purchase orders.",
    description: "Manage PO status, incoming materials and supplier performance.",
    records: purchaseOrders,
    columns: ["id", "supplier", "material", "quantity", "delivery", "status"],
    labels: ["PO Number", "Supplier", "Material", "Quantity", "Delivery Date", "Status"],
    metrics: [
      ["Purchase Orders", "48"],
      ["Suppliers", "32"],
      ["In Transit", "12"],
      ["Inventory Items", "1,240"],
    ],
  },

  service: {
    title: "After-Sales Service",
    subtitle: "Manage RMA, repair requests and warranty claims.",
    description: "Track customer service, repairs and spare parts.",
    records: serviceRequests,
    columns: ["id", "customer", "product", "issue", "priority", "status"],
    labels: ["RMA ID", "Customer", "Product", "Issue", "Priority", "Status"],
    metrics: [
      ["Open RMAs", "18"],
      ["In Repair", "08"],
      ["Resolved", "42"],
      ["Warranty Claims", "06"],
    ],
  },

  collaboration: {
    title: "Collaboration & Knowledge",
    subtitle: "Manage engineering documents and team collaboration.",
    description: "Access approved documents, revisions and knowledge resources.",
    records: documents,
    columns: ["id", "name", "type", "owner", "version", "status"],
    labels: ["Document ID", "Document Name", "Type", "Owner", "Version", "Status"],
    metrics: [
      ["Total Documents", "256"],
      ["Approved", "210"],
      ["Under Review", "18"],
      ["Knowledge Articles", "85"],
    ],
  },
};