import type { FileNode } from "@/types";

/**
 * Demo application packets. Ids stay stable so unit and e2e tests can target
 * rows without scraping visible names.
 *
 * Home
 * ├── Stanford
 * │   ├── Recs
 * │   │   ├── Teacher_Rec.pdf
 * │   │   └── Counselor_Note.txt
 * │   ├── Why_Stanford.pdf
 * │   ├── Activities.pdf
 * │   └── Common_App_Essay.pdf   (required)
 * ├── MIT
 * │   ├── Research_Abstract.pdf
 * │   └── Why_MIT.pdf
 * ├── UTCN
 * │   ├── Diploma.pdf
 * │   └── Language_Cert.pdf
 * ├── Official_Transcript.pdf    (required)
 * ├── Resume.pdf
 * └── SAT_Report.pdf
 */
export const SEED_NODES: FileNode[] = [
  {
    id: "1",
    name: "Stanford",
    type: "folder",
    parentId: null,
    order: 0,
    updatedAt: "Oct 25, 2023",
  },
  { id: "2", name: "MIT", type: "folder", parentId: null, order: 1, updatedAt: "Oct 26, 2023" },
  {
    id: "10",
    name: "UTCN",
    type: "folder",
    parentId: null,
    order: 2,
    updatedAt: "Nov 3, 2023",
  },
  {
    id: "7",
    name: "Official_Transcript.pdf",
    type: "file",
    parentId: null,
    order: 3,
    size: "1.1 MB",
    updatedAt: "Oct 31, 2023",
    mandatory: true,
  },
  {
    id: "13",
    name: "Resume.pdf",
    type: "file",
    parentId: null,
    order: 4,
    size: "240 KB",
    updatedAt: "Nov 4, 2023",
  },
  {
    id: "16",
    name: "SAT_Report.pdf",
    type: "file",
    parentId: null,
    order: 5,
    size: "820 KB",
    updatedAt: "Nov 7, 2023",
  },

  { id: "3", name: "Recs", type: "folder", parentId: "1", order: 0, updatedAt: "Oct 27, 2023" },
  {
    id: "4",
    name: "Why_Stanford.pdf",
    type: "file",
    parentId: "1",
    order: 1,
    size: "180 KB",
    updatedAt: "Oct 28, 2023",
  },
  {
    id: "8",
    name: "Activities.pdf",
    type: "file",
    parentId: "1",
    order: 2,
    size: "96 KB",
    updatedAt: "Nov 1, 2023",
  },
  {
    id: "14",
    name: "Common_App_Essay.pdf",
    type: "file",
    parentId: "1",
    order: 3,
    size: "210 KB",
    updatedAt: "Nov 5, 2023",
    mandatory: true,
  },

  {
    id: "5",
    name: "Research_Abstract.pdf",
    type: "file",
    parentId: "2",
    order: 0,
    size: "640 KB",
    updatedAt: "Oct 29, 2023",
  },
  {
    id: "15",
    name: "Why_MIT.pdf",
    type: "file",
    parentId: "2",
    order: 1,
    size: "150 KB",
    updatedAt: "Nov 6, 2023",
  },

  {
    id: "6",
    name: "Teacher_Rec.pdf",
    type: "file",
    parentId: "3",
    order: 0,
    size: "320 KB",
    updatedAt: "Oct 30, 2023",
  },
  {
    id: "9",
    name: "Counselor_Note.txt",
    type: "file",
    parentId: "3",
    order: 1,
    size: "12 KB",
    updatedAt: "Nov 2, 2023",
  },

  {
    id: "11",
    name: "Diploma.pdf",
    type: "file",
    parentId: "10",
    order: 0,
    size: "2.1 MB",
    updatedAt: "Nov 3, 2023",
  },
  {
    id: "12",
    name: "Language_Cert.pdf",
    type: "file",
    parentId: "10",
    order: 1,
    size: "540 KB",
    updatedAt: "Nov 3, 2023",
  },
];

export function formatToday(): string {
  return new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
