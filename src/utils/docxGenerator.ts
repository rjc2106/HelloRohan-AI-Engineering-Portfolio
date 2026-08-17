import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  ExternalHyperlink,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
} from 'docx';
import { PERSONAL_INFO, SKILL_CATEGORIES, EXPERIENCES, PROJECTS, EDUCATION, CERTIFICATIONS } from '../data';

function createSectionHeading(title: string): Paragraph {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 120 },
    border: {
      bottom: {
        color: "333333",
        space: 2,
        style: BorderStyle.SINGLE,
        size: 6,
      },
    },
    children: [
      new TextRun({
        text: title.toUpperCase(),
        bold: true,
        size: 22, // 11pt
        font: "Calibri",
        color: "111111",
      }),
    ],
  });
}

export async function generateDocxResume(): Promise<Blob> {
  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 720, // 0.5 in
              bottom: 720,
              left: 720,
              right: 720,
            },
          },
        },
        children: [
          // NAME
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: PERSONAL_INFO.name.toUpperCase(),
                bold: true,
                size: 32, // 16pt
                font: "Calibri",
                color: "000000",
              }),
            ],
          }),

          // TITLE
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 60, after: 120 },
            children: [
              new TextRun({
                text: PERSONAL_INFO.title,
                bold: true,
                size: 20, // 10pt
                font: "Calibri",
                color: "333333",
              }),
            ],
          }),

          // CONTACT INFO WITH EMBEDDED HYPERLINKS
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
            children: [
              new TextRun({
                text: `${PERSONAL_INFO.location}  |  Phone: ${PERSONAL_INFO.phone}  |  Email: `,
                size: 18, // 9pt
                font: "Calibri",
                color: "444444",
              }),
              new ExternalHyperlink({
                children: [
                  new TextRun({
                    text: PERSONAL_INFO.email,
                    size: 18,
                    font: "Calibri",
                    color: "0055CC",
                    style: "Hyperlink",
                  }),
                ],
                link: `mailto:${PERSONAL_INFO.email}`,
              }),
              new TextRun({
                text: `\nLinkedIn: `,
                size: 18,
                font: "Calibri",
                color: "444444",
              }),
              new ExternalHyperlink({
                children: [
                  new TextRun({
                    text: `https://${PERSONAL_INFO.linkedin}`,
                    size: 18,
                    font: "Calibri",
                    color: "0055CC",
                    style: "Hyperlink",
                  }),
                ],
                link: `https://${PERSONAL_INFO.linkedin}`,
              }),
              new TextRun({
                text: `  |  GitHub: `,
                size: 18,
                font: "Calibri",
                color: "444444",
              }),
              new ExternalHyperlink({
                children: [
                  new TextRun({
                    text: `https://${PERSONAL_INFO.github}`,
                    size: 18,
                    font: "Calibri",
                    color: "0055CC",
                    style: "Hyperlink",
                  }),
                ],
                link: `https://${PERSONAL_INFO.github}`,
              }),
              new TextRun({
                text: `  |  X: `,
                size: 18,
                font: "Calibri",
                color: "444444",
              }),
              new ExternalHyperlink({
                children: [
                  new TextRun({
                    text: `https://${PERSONAL_INFO.twitter}`,
                    size: 18,
                    font: "Calibri",
                    color: "0055CC",
                    style: "Hyperlink",
                  }),
                ],
                link: `https://${PERSONAL_INFO.twitter}`,
              }),
            ],
          }),

          // PROFESSIONAL SUMMARY
          createSectionHeading("Professional Summary"),
          new Paragraph({
            spacing: { after: 180 },
            children: [
              new TextRun({
                text: PERSONAL_INFO.summary,
                size: 20, // 10pt
                font: "Calibri",
                color: "222222",
              }),
            ],
          }),

          // TECHNICAL SKILLS
          createSectionHeading("Technical Skills"),
          ...SKILL_CATEGORIES.map(
            (cat) =>
              new Paragraph({
                spacing: { after: 60 },
                children: [
                  new TextRun({
                    text: `${cat.title}: `,
                    bold: true,
                    size: 20,
                    font: "Calibri",
                    color: "111111",
                  }),
                  new TextRun({
                    text: cat.skills.join(", "),
                    size: 20,
                    font: "Calibri",
                    color: "333333",
                  }),
                ],
              })
          ),

          // PROFESSIONAL EXPERIENCE
          createSectionHeading("Professional Experience"),
          ...EXPERIENCES.flatMap((exp) => [
            new Paragraph({
              spacing: { before: 120, after: 40 },
              children: [
                new TextRun({
                  text: `${exp.company} `,
                  bold: true,
                  size: 21,
                  font: "Calibri",
                  color: "000000",
                }),
                new TextRun({
                  text: `— ${exp.role} `,
                  bold: true,
                  size: 20,
                  font: "Calibri",
                  color: "333333",
                }),
                new TextRun({
                  text: `(${exp.period} | ${exp.location})`,
                  size: 19,
                  font: "Calibri",
                  color: "555555",
                }),
              ],
            }),
            ...exp.highlights.map(
              (highlight) =>
                new Paragraph({
                  bullet: { level: 0 },
                  spacing: { after: 40 },
                  children: [
                    new TextRun({
                      text: highlight,
                      size: 19, // 9.5pt
                      font: "Calibri",
                      color: "222222",
                    }),
                  ],
                })
            ),
          ]),

          // PROJECTS WITH HYPERLINKS
          createSectionHeading("Projects"),
          ...PROJECTS.flatMap((proj) => [
            new Paragraph({
              spacing: { before: 120, after: 40 },
              children: [
                new TextRun({
                  text: `${proj.title} `,
                  bold: true,
                  size: 21,
                  font: "Calibri",
                  color: "000000",
                }),
                new TextRun({
                  text: `(${proj.category} | ${proj.year}) `,
                  italics: true,
                  size: 19,
                  font: "Calibri",
                  color: "555555",
                }),
                ...(proj.demoUrl
                  ? [
                      new TextRun({
                        text: ` | Link: `,
                        size: 18,
                        font: "Calibri",
                        color: "555555",
                      }),
                      new ExternalHyperlink({
                        children: [
                          new TextRun({
                            text: proj.demoUrl,
                            size: 18,
                            font: "Calibri",
                            color: "0055CC",
                            style: "Hyperlink",
                          }),
                        ],
                        link: proj.demoUrl,
                      }),
                    ]
                  : []),
              ],
            }),
            ...proj.highlights.map(
              (highlight) =>
                new Paragraph({
                  bullet: { level: 0 },
                  spacing: { after: 40 },
                  children: [
                    new TextRun({
                      text: highlight,
                      size: 19,
                      font: "Calibri",
                      color: "222222",
                    }),
                  ],
                })
            ),
          ]),

          // EDUCATION
          createSectionHeading("Education"),
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: `${EDUCATION.degree} `,
                bold: true,
                size: 20,
                font: "Calibri",
                color: "000000",
              }),
              new TextRun({
                text: `— ${EDUCATION.institution} `,
                size: 20,
                font: "Calibri",
                color: "333333",
              }),
              new TextRun({
                text: `(${EDUCATION.period})`,
                size: 19,
                font: "Calibri",
                color: "555555",
              }),
            ],
          }),

          // CERTIFICATIONS
          createSectionHeading("Certifications"),
          ...CERTIFICATIONS.map(
            (cert) =>
              new Paragraph({
                bullet: { level: 0 },
                spacing: { after: 40 },
                children: [
                  new TextRun({
                    text: `${cert.title} `,
                    bold: true,
                    size: 19,
                    font: "Calibri",
                    color: "111111",
                  }),
                  new TextRun({
                    text: `— ${cert.issuer}${cert.issueDate ? ` (${cert.issueDate})` : ''} `,
                    size: 19,
                    font: "Calibri",
                    color: "444444",
                  }),
                  ...(cert.credentialId
                    ? [
                        new TextRun({
                          text: `[Credential ID: ${cert.credentialId}] `,
                          size: 18,
                          font: "Calibri",
                          color: "666666",
                        }),
                      ]
                    : []),
                  ...(cert.credentialUrl
                    ? [
                        new ExternalHyperlink({
                          children: [
                            new TextRun({
                              text: `[Verify Credential]`,
                              size: 18,
                              font: "Calibri",
                              color: "0055CC",
                              style: "Hyperlink",
                            }),
                          ],
                          link: cert.credentialUrl,
                        }),
                      ]
                    : []),
                ],
              })
          ),
        ],
      },
    ],
  });

  return await Packer.toBlob(doc);
}
