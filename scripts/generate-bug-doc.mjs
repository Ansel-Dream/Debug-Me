import { Packer, Paragraph, TextRun, Document } from "docx";
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const bugs = [
  "Backend Login API returns HTTP 200 for invalid password instead of an error status.",
  "Backend inventory endpoint mutates list with splice and returns wrong total count metadata.",
  "Order search logic converts query to uppercase while customer names are lowercased, causing failed matches.",
  "Order status filter compares uppercase stored status to lowercase query, so status filtering breaks.",
  "Order sorting branch is reversed for asc and desc values, returning unexpected chronology.",
  "New orders are created with lowercase status pending while dashboard expects uppercase values in other flows.",
  "Dashboard pending orders metric checks lowercase pending and misses uppercase PENDING records.",
  "Revenue calculation ignores item quantity and sums only unitPrice values, producing incorrect totals.",
  "Frontend login panel assumes result.profile always exists and can crash on failed login response.",
  "Tickets panel default severity uses HIGH uppercase but backend data uses lowercase values, leading to empty lists."
];

const doc = new Document({
  sections: [
    {
      properties: {},
      children: [
        new Paragraph({
          children: [
            new TextRun({
              text: "Debug Practice Bug List (No Solutions)",
              bold: true,
              size: 32
            })
          ]
        }),
        new Paragraph("System: OpsFlow - Node.js backend + Vite React frontend"),
        new Paragraph("Total bugs listed: 10"),
        ...bugs.map(
          (bug, index) =>
            new Paragraph({
              text: `${index + 1}. ${bug}`,
              spacing: { after: 160 }
            })
        )
      ]
    }
  ]
});

const buffer = await Packer.toBuffer(doc);
const outputPath = join(process.cwd(), "Debug-Practice-Bug-List.docx");
writeFileSync(outputPath, buffer);
console.log(`Created ${outputPath}`);
