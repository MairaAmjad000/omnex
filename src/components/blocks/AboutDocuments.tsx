"use client";

import { Fragment } from "react";
import type { AboutDocumentsBlock } from "@/types/blocks";
import { Lines } from "@/components/ui/Lines";

type Doc = AboutDocumentsBlock["groups"][number]["docs"][number];

/** Downloads `fileUrl` when the CMS provides one, otherwise a clearly-labelled placeholder file. */
function download(doc: Doc) {
  const a = document.createElement("a");
  let objectUrl: string | null = null;
  if (doc.fileUrl) {
    a.href = doc.fileUrl;
  } else {
    const text = `SAMPLE FILE\n\n${doc.title}\n\nPlaceholder for design preview. Replace with the real document before launch.\n`;
    objectUrl = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    a.href = objectUrl;
  }
  a.download = doc.fileName;
  a.click();
  if (objectUrl) window.setTimeout(() => URL.revokeObjectURL(objectUrl as string), 1500);
}

export function AboutDocuments({ block }: { block: AboutDocumentsBlock }) {
  return (
    <section className={block.className} id={block.id}>
      <div className="wrap ab-docs-grid">
        <div className="ab-docs-copy">
          <div className="tag" data-r="">{block.eyebrow}</div>
          <h2 data-r=""><Lines lines={block.title} /></h2>
          <p data-r="">{block.text}</p>
        </div>
        <div className="ab-groups">
          {block.groups.map((g) => (
            <Fragment key={g.title}>
              <h3 className="ab-gh" data-r="">{g.title}</h3>
              <ul className="ab-shelf">
                {g.docs.map((d) => (
                  <li className="ab-doc" data-r="" key={d.title}>
                    <span className="ab-file" aria-hidden="true">{d.fileType}</span>
                    <div>
                      <h3>{d.title}</h3>
                      <div className="ab-meta">{d.meta}</div>
                      {d.status && <div className={`st ${d.status.tone}`}>{d.status.label}</div>}
                      <button className="ab-get" type="button" onClick={() => download(d)}>{d.downloadLabel}</button>
                    </div>
                  </li>
                ))}
              </ul>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
