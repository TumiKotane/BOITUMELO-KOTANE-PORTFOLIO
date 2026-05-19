"use client";

export default function AboutTab() {
  return (
    <div className="font-mono text-editor leading-[1.6]">
      {/* Code-style about section */}
      <div className="py-2">
        {lines.map((line, i) => (
          <div key={i} className="code-line flex px-4">
            <span className="line-number">{i + 1}</span>
            <span className="flex-1">{line}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const lines = [
  <span key="1" className="text-syntax-keyword">interface</span>,
  <span key="2">
    <span className="text-syntax-keyword">interface </span>
    <span className="text-syntax-type">Developer</span>
    <span className="text-text-primary"> {"{"}</span>
  </span>,
  <span key="3">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">name</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-string">&quot;Boitumelo Kotane&quot;</span>
    <span className="text-text-primary">;</span>
  </span>,
  <span key="4">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">role</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-string">&quot;Software Engineer&quot;</span>
    <span className="text-text-primary">;</span>
  </span>,
  <span key="5">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">company</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-string">&quot;Edhost&quot;</span>
    <span className="text-text-primary">;</span>
  </span>,
  <span key="6">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">location</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-string">&quot;Gauteng, South Africa&quot;</span>
    <span className="text-text-primary">;</span>
  </span>,
  <span key="7">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">education</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-type">string</span>
    <span className="text-text-primary">[];</span>
  </span>,
  <span key="8">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">mentored</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-number">20</span>
    <span className="text-text-primary">+;</span>
  </span>,
  <span key="9" className="text-text-primary">{"}"}</span>,
  <span key="10">&nbsp;</span>,
  <span key="11" className="text-syntax-comment">{"// Professional summary"}</span>,
  <span key="12">
    <span className="text-syntax-keyword">const </span>
    <span className="text-syntax-variable">about</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-type">Developer</span>
    <span className="text-text-primary"> = {"{"}</span>
  </span>,
  <span key="13">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">name</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-string">&quot;Boitumelo Kotane&quot;</span>
    <span className="text-text-primary">,</span>
  </span>,
  <span key="14">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">role</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-string">&quot;Software Engineer&quot;</span>
    <span className="text-text-primary">,</span>
  </span>,
  <span key="15">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">company</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-string">&quot;Edhost&quot;</span>
    <span className="text-text-primary">,</span>
  </span>,
  <span key="16">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">location</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-string">&quot;Gauteng, South Africa&quot;</span>
    <span className="text-text-primary">,</span>
  </span>,
  <span key="17">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">education</span>
    <span className="text-text-primary">: [</span>
  </span>,
  <span key="18">
    <span className="text-text-primary">    </span>
    <span className="text-syntax-string">&quot;ALX (Holberton School) — Software Engineering&quot;</span>
    <span className="text-text-primary">,</span>
  </span>,
  <span key="19">
    <span className="text-text-primary">    </span>
    <span className="text-syntax-string">&quot;Regenesys — Data Science Introduction&quot;</span>
    <span className="text-text-primary">,</span>
  </span>,
  <span key="20">
    <span className="text-text-primary">  ],</span>
  </span>,
  <span key="21">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">mentored</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-number">20</span>
    <span className="text-text-primary">,</span>
  </span>,
  <span key="22" className="text-text-primary">{"};"}</span>,
  <span key="23">&nbsp;</span>,
  <span key="24" className="text-syntax-comment">{"/**"}</span>,
  <span key="25" className="text-syntax-comment">{" * I build and maintain full-stack web applications,"}</span>,
  <span key="26" className="text-syntax-comment">{" * collaborating with cross-functional teams to deliver"}</span>,
  <span key="27" className="text-syntax-comment">{" * scalable solutions. My passion lies in creating clean,"}</span>,
  <span key="28" className="text-syntax-comment">{" * performant code that solves real-world problems."}</span>,
  <span key="29" className="text-syntax-comment">{" *"}</span>,
  <span key="30" className="text-syntax-comment">{" * As a Student Technical Mentor at ALX, I mentored 20+"}</span>,
  <span key="31" className="text-syntax-comment">{" * students through software engineering fundamentals."}</span>,
  <span key="32" className="text-syntax-comment">{" */"}</span>,
].map((content, i) => content);
