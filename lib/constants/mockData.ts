export interface Request {
  id: number;
  journeyId: string;
  applicationId: string;
  name: string;
  stage: number;
  status: "Complete" | "In Progress" | "Incomplete" | "Failed";
  action: string;
}

export const MOCK_REQUESTS: Request[] = [
  {
    id: 1,
    journeyId: "JRN001",
    applicationId: "APP1001",
    name: "John Doe",
    stage: 5,
    status: "In Progress",
    action: "Pending",
  },
  {
    id: 2,
    journeyId: "JRN002",
    applicationId: "APP1002",
    name: "Jane Smith",
    stage: 5,
    status: "Complete",
    action: "View",
  },
  {
    id: 3,
    journeyId: "JRN003",
    applicationId: "APP1003",
    name: "Robert Johnson",
    stage: 2,
    status: "Incomplete",
    action: "Resume",
  },
  {
    id: 4,
    journeyId: "JRN004",
    applicationId: "APP1004",
    name: "Emily Davis",
    stage: 1,
    status: "Failed",
    action: "Restart",
  },
  {
    id: 5,
    journeyId: "JRN005",
    applicationId: "APP1005",
    name: "Michael Wilson",
    stage: 5,
    status: "Complete",
    action: "View",
  },
  {
    id: 6,
    journeyId: "JRN006",
    applicationId: "APP1006",
    name: "Sarah Brown",
    stage: 5,
    status: "In Progress",
    action: "Pending",
  },
  {
    id: 7,
    journeyId: "JRN007",
    applicationId: "APP1007",
    name: "David Martinez",
    stage: 5,
    status: "Complete",
    action: "View",
  },
  {
    id: 8,
    journeyId: "JRN008",
    applicationId: "APP1008",
    name: "Lisa Anderson",
    stage: 3,
    status: "Incomplete",
    action: "Resume",
  },
  {
    id: 9,
    journeyId: "JRN009",
    applicationId: "APP1009",
    name: "James Taylor",
    stage: 5,
    status: "In Progress",
    action: "Pending",
  },
  {
    id: 10,
    journeyId: "JRN010",
    applicationId: "APP1010",
    name: "Patricia Thomas",
    stage: 1,
    status: "Failed",
    action: "Restart",
  },
  {
    id: 11,
    journeyId: "JRN011",
    applicationId: "APP1011",
    name: "Christopher Lee",
    stage: 5,
    status: "Complete",
    action: "View",
  },
  {
    id: 12,
    journeyId: "JRN012",
    applicationId: "APP1012",
    name: "Nancy White",
    stage: 4,
    status: "Incomplete",
    action: "Resume",
  },
];

export const STATUS_OPTIONS = [
  { value: "all", label: "All Status" },
  { value: "Complete", label: "Complete" },
  { value: "In Progress", label: "In Progress" },
  { value: "Incomplete", label: "Incomplete" },
  { value: "Failed", label: "Failed" },
];

export const STATUS_COLORS: Record<Request["status"], string> = {
  Complete: "success",
  "In Progress": "info",
  Incomplete: "warning",
  Failed: "error",
};
