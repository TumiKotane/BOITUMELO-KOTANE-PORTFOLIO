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
    <span className="text-syntax-string">&quot;Software Engineer — Full-Stack | Backend &amp; API&quot;</span>
    <span className="text-text-primary">;</span>
  </span>,
  <span key="5">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">company</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-string">&quot;Edhost Pty Ltd&quot;</span>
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
    <span className="text-syntax-property">experience</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-string">&quot;4 years&quot;</span>
    <span className="text-text-primary">;</span>
  </span>,
  <span key="8">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">specialisations</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-type">string</span>
    <span className="text-text-primary">[];</span>
  </span>,
  <span key="9">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">education</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-type">string</span>
    <span className="text-text-primary">[];</span>
  </span>,
  <span key="10">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">mentored</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-number">20</span>
    <span className="text-text-primary">+;</span>
  </span>,
  <span key="11" className="text-text-primary">{"}"}</span>,
  <span key="12">&nbsp;</span>,
  <span key="13" className="text-syntax-comment">{"// Professional summary"}</span>,
  <span key="14">
    <span className="text-syntax-keyword">const </span>
    <span className="text-syntax-variable">about</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-type">Developer</span>
    <span className="text-text-primary"> = {"{"}</span>
  </span>,
  <span key="15">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">name</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-string">&quot;Boitumelo Kotane&quot;</span>
    <span className="text-text-primary">,</span>
  </span>,
  <span key="16">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">role</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-string">&quot;Software Engineer — Full-Stack | Backend &amp; API&quot;</span>
    <span className="text-text-primary">,</span>
  </span>,
  <span key="17">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">company</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-string">&quot;Edhost Pty Ltd&quot;</span>
    <span className="text-text-primary">,</span>
  </span>,
  <span key="18">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">location</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-string">&quot;Gauteng, South Africa&quot;</span>
    <span className="text-text-primary">,</span>
  </span>,
  <span key="19">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">experience</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-string">&quot;4 years&quot;</span>
    <span className="text-text-primary">,</span>
  </span>,
  <span key="20">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">specialisations</span>
    <span className="text-text-primary">: [</span>
  </span>,
  <span key="21">
    <span className="text-text-primary">    </span>
    <span className="text-syntax-string">&quot;Backend API Development&quot;</span>
    <span className="text-text-primary">,</span>
  </span>,
  <span key="22">
    <span className="text-text-primary">    </span>
    <span className="text-syntax-string">&quot;Payment System Integration&quot;</span>
    <span className="text-text-primary">,</span>
  </span>,
  <span key="23">
    <span className="text-text-primary">    </span>
    <span className="text-syntax-string">&quot;Real-time Multi-Service Architecture&quot;</span>
    <span className="text-text-primary">,</span>
  </span>,
  <span key="24">
    <span className="text-text-primary">    </span>
    <span className="text-syntax-string">&quot;AI-Augmented Systems (RAG, Vector Search)&quot;</span>
    <span className="text-text-primary">,</span>
  </span>,
  <span key="25">
    <span className="text-text-primary">  ],</span>
  </span>,
  <span key="26">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">education</span>
    <span className="text-text-primary">: [</span>
  </span>,
  <span key="27">
    <span className="text-text-primary">    </span>
    <span className="text-syntax-string">&quot;ALX (Holberton School) — Software Engineering&quot;</span>
    <span className="text-text-primary">,</span>
  </span>,
  <span key="28">
    <span className="text-text-primary">    </span>
    <span className="text-syntax-string">&quot;IIE Varsity College — BSc Computer Science&quot;</span>
    <span className="text-text-primary">,</span>
  </span>,
  <span key="29">
    <span className="text-text-primary">    </span>
    <span className="text-syntax-string">&quot;Regenesys — Data Science Introduction&quot;</span>
    <span className="text-text-primary">,</span>
  </span>,
  <span key="30">
    <span className="text-text-primary">  ],</span>
  </span>,
  <span key="31">
    <span className="text-text-primary">  </span>
    <span className="text-syntax-property">mentored</span>
    <span className="text-text-primary">: </span>
    <span className="text-syntax-number">20</span>
    <span className="text-text-primary">,</span>
  </span>,
  <span key="32" className="text-text-primary">{"};"}</span>,
  <span key="33">&nbsp;</span>,
  <span key="34" className="text-syntax-comment">{"/**"}</span>,
  <span key="35" className="text-syntax-comment">{" * I build and deploy full-stack web and mobile applications,"}</span>,
  <span key="36" className="text-syntax-comment">{" * specialising in backend APIs, payment integration,"}</span>,
  <span key="37" className="text-syntax-comment">{" * real-time architecture, and AI-augmented systems."}</span>,
  <span key="38" className="text-syntax-comment">{" *"}</span>,
  <span key="39" className="text-syntax-comment">{" * Delivered production-grade systems handling live Paystack"}</span>,
  <span key="40" className="text-syntax-comment">{" * and Stripe transactions, escrow flows, GraphQL APIs with"}</span>,
  <span key="41" className="text-syntax-comment">{" * real-time WebSocket subscriptions, and RAG-powered AI"}</span>,
  <span key="42" className="text-syntax-comment">{" * assistants for event validation and curriculum tutoring."}</span>,
  <span key="43" className="text-syntax-comment">{" *"}</span>,
  <span key="44" className="text-syntax-comment">{" * As a Student Technical Mentor at ALX, I mentored 20+"}</span>,
  <span key="45" className="text-syntax-comment">{" * students through software engineering fundamentals."}</span>,
  <span key="46" className="text-syntax-comment">{" */"}</span>,
].map((content, i) => content);
