"use client";

import { experience } from "@/data/experience";

export default function ExperienceTab() {
  const codeLines: React.ReactNode[] = [];

  codeLines.push(
    <span className="text-syntax-comment">{"// experience.ts — Career timeline"}</span>
  );
  codeLines.push(<span>&nbsp;</span>);
  codeLines.push(
    <span>
      <span className="text-syntax-keyword">interface </span>
      <span className="text-syntax-type">Experience</span>
      <span className="text-text-primary"> {"{"}</span>
    </span>
  );
  codeLines.push(
    <span>
      <span className="text-text-primary">  </span>
      <span className="text-syntax-property">type</span>
      <span className="text-text-primary">: </span>
      <span className="text-syntax-string">&quot;work&quot;</span>
      <span className="text-text-primary"> | </span>
      <span className="text-syntax-string">&quot;education&quot;</span>
      <span className="text-text-primary">;</span>
    </span>
  );
  codeLines.push(
    <span>
      <span className="text-text-primary">  </span>
      <span className="text-syntax-property">title</span>
      <span className="text-text-primary">: </span>
      <span className="text-syntax-type">string</span>
      <span className="text-text-primary">;</span>
    </span>
  );
  codeLines.push(
    <span>
      <span className="text-text-primary">  </span>
      <span className="text-syntax-property">org</span>
      <span className="text-text-primary">: </span>
      <span className="text-syntax-type">string</span>
      <span className="text-text-primary">;</span>
    </span>
  );
  codeLines.push(
    <span>
      <span className="text-text-primary">  </span>
      <span className="text-syntax-property">period</span>
      <span className="text-text-primary">: </span>
      <span className="text-syntax-type">string</span>
      <span className="text-text-primary">;</span>
    </span>
  );
  codeLines.push(<span className="text-text-primary">{"}"}</span>);
  codeLines.push(<span>&nbsp;</span>);
  codeLines.push(
    <span>
      <span className="text-syntax-keyword">const </span>
      <span className="text-syntax-variable">timeline</span>
      <span className="text-text-primary">: </span>
      <span className="text-syntax-type">Experience</span>
      <span className="text-text-primary">[] = [</span>
    </span>
  );

  for (const item of experience) {
    codeLines.push(<span className="text-text-primary">  {"{"}</span>);
    codeLines.push(
      <span>
        <span className="text-text-primary">    </span>
        <span className="text-syntax-property">type</span>
        <span className="text-text-primary">: </span>
        <span className="text-syntax-string">&quot;{item.type}&quot;</span>
        <span className="text-text-primary">,</span>
      </span>
    );
    codeLines.push(
      <span>
        <span className="text-text-primary">    </span>
        <span className="text-syntax-property">title</span>
        <span className="text-text-primary">: </span>
        <span className="text-syntax-string">&quot;{item.title}&quot;</span>
        <span className="text-text-primary">,</span>
      </span>
    );
    codeLines.push(
      <span>
        <span className="text-text-primary">    </span>
        <span className="text-syntax-property">org</span>
        <span className="text-text-primary">: </span>
        <span className="text-syntax-string">&quot;{item.organization}&quot;</span>
        <span className="text-text-primary">,</span>
      </span>
    );
    codeLines.push(
      <span>
        <span className="text-text-primary">    </span>
        <span className="text-syntax-property">period</span>
        <span className="text-text-primary">: </span>
        <span className="text-syntax-string">&quot;{item.dateRange}&quot;</span>
        <span className="text-text-primary">,</span>
      </span>
    );
    codeLines.push(
      <span>
        <span className="text-text-primary">    </span>
        <span className="text-syntax-comment">// {item.description}</span>
      </span>
    );
    codeLines.push(<span className="text-text-primary">  {"},"}</span>);
  }

  codeLines.push(<span className="text-text-primary">];</span>);

  return (
    <div className="font-mono text-editor leading-[1.6]">
      <div className="py-2">
        {codeLines.map((line, i) => (
          <div key={i} className="code-line flex px-4">
            <span className="line-number">{i + 1}</span>
            <span className="flex-1">{line}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
