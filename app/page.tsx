import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <header className="site-header w-full">
        <div className="container nav">
          <a className="brand" href="#top" aria-label="agent-kit home">
            <span className="brand-mark">&gt;_</span>
            <span>agent-kit</span>
            <span className="version">v0.1</span>
          </a>
          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#features">Features</a>
            <a href="#architecture">Architecture</a>
            <a href="#quickstart">Quickstart</a>
            <a href="#mainnet">Mainnet Proof</a>
            <a href="#grant-fit">Grant Fit</a>
          </nav>
          <div className="nav-actions">
            <span className="network-pill">
              <span className="dot" />
              Celo Mainnet
            </span>
            <a className="btn btn-ghost" href="https://github.com/ronexlemon/agent-kit" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="btn btn-primary" href="#quickstart">
              Get Started
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="w-full">
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="eyebrow">
                <span className="dot" /> Open-source Go SDK + CLI for Celo’s agent economy
              </div>
              <h1>
                Go infrastructure for AI agents <span className="accent-word">on Celo.</span>
              </h1>
              <p className="lead">
                agent-kit helps developers create metadata, publish it to IPFS, register agents on-chain, resolve service endpoints, and read reputation signals through reusable Go tooling.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#quickstart">
                  Start building
                </a>
                <a className="btn btn-ghost" href="https://github.com/ronexlemon/agent-kit" target="_blank" rel="noreferrer">
                  View GitHub
                </a>
                <a className="btn btn-accent" href="#mainnet">
                  View mainnet proof
                </a>
              </div>
              <div className="trust-row" aria-label="Project qualities">
                <span className="trust-chip"><span className="check">✓</span> Infrastructure, not an app</span>
                <span className="trust-chip"><span className="check">✓</span> ERC-8004-compatible direction</span>
                <span className="trust-chip"><span className="check">✓</span> Celo-native by design</span>
              </div>
            </div>

            <div className="proof-stack" aria-label="Terminal quickstart preview">
              <div className="terminal-card">
                <div className="terminal-top">
                  <div className="traffic"><span /><span /><span /></div>
                  <div className="terminal-label">agent-kit quickstart</div>
                </div>
                <div className="code-body">
                  <pre>
                    <span className="cmd">$</span> go install github.com/ronexlemon/agent-kit/cmd/agent-kit@latest{"\n\n"}
                    <span className="cmd">$</span> agent-kit create \{"\n"}
                    {"  "}<span className="flag">--name</span> <span className="str">&quot;Celo Assistant Agent&quot;</span> \{"\n"}
                    {"  "}<span className="flag">--service</span> <span className="str">&quot;MCP:https://agent.example/mcp&quot;</span> \{"\n"}
                    {"  "}<span className="flag">--service</span> <span className="str">&quot;A2A:https://agent.example/a2a&quot;</span>{"\n\n"}
                    <span className="cmd">$</span> agent-kit publish ./agent.json <span className="flag">--provider</span> pinata{"\n"}
                    <span className="ok">✓</span> Metadata pinned to <span className="str">ipfs://bafy...</span>{"\n\n"}
                    <span className="cmd">$</span> agent-kit register <span className="flag">--network</span> celo <span className="flag">--metadata</span> ipfs://bafy...{"\n"}
                    <span className="ok">✓</span> Registered agent <span className="dim">ID:</span> 1{"\n\n"}
                    <span className="cmd">$</span> agent-kit resolve <span className="ref">eip155:42220:0xRegistry:1</span>{"\n"}
                    <span className="ok">✓</span> services: MCP, A2A
                  </pre>
                </div>
              </div>
              <div className="mainnet-strip">
                <div className="mini-proof"><span>Network</span><strong>Celo Mainnet</strong></div>
                <div className="mini-proof"><span>Chain ID</span><strong>42220</strong></div>
                <div className="mini-proof"><span>Status</span><strong>Demo-ready path</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <div className="section-kicker">Why it exists</div>
              <h2>Agents need more than wallets.</h2>
              <p className="section-copy">
                Useful on-chain agents need identity, metadata, service discovery, verifiable ownership, and reputation. agent-kit packages those building blocks into a Go SDK and CLI that other Celo builders can reuse.
              </p>
            </div>
            <div className="proof-cards">
              <div className="proof-card"><strong>SDK</strong><span>Reusable Go packages for metadata, registry, resolver, network, and reputation workflows.</span></div>
              <div className="proof-card"><strong>CLI</strong><span>A practical developer path for creating, publishing, registering, and resolving agents.</span></div>
              <div className="proof-card"><strong>Celo</strong><span>Designed around mainnet proof, agent references, explorer links, and public documentation.</span></div>
            </div>
          </div>
        </section>

        <section id="features" className="section">
          <div className="container">
            <div className="section-head">
              <div className="section-kicker">Core modules</div>
              <h2>The minimum useful stack for agent infrastructure.</h2>
              <p className="section-copy">
                The homepage should make one thing clear to reviewers and builders: this is infrastructure they can install, inspect, and build with.
              </p>
            </div>
            <div className="feature-grid">
              <article className="feature-card"><div className="icon-box">{"{}"}</div><h3>Agent Metadata</h3><p>Create ERC-8004-style metadata documents with name, description, image, service endpoints, and canonical references.</p></article>
              <article className="feature-card"><div className="icon-box">⎇</div><h3>Service Discovery</h3><p>Describe MCP, A2A, HTTP API, and custom service endpoints so other agents and apps can discover capabilities.</p></article>
              <article className="feature-card"><div className="icon-box">↥</div><h3>IPFS Publishing</h3><p>Publish metadata to IPFS through Pinata or compatible providers and reuse returned URIs for registry operations.</p></article>
              <article className="feature-card"><div className="icon-box">⌁</div><h3>Celo Registry Client</h3><p>Register, update, and resolve agents through Celo-compatible smart contract registry interfaces.</p></article>
              <article className="feature-card"><div className="icon-box">#</div><h3>Agent References</h3><p>Generate canonical refs such as eip155:42220:&lt;registry&gt;:&lt;agentId&gt; for consistent cross-tool resolution.</p></article>
              <article className="feature-card"><div className="icon-box">✓</div><h3>Reputation Client</h3><p>Submit and read feedback signals that help create trust layers for discoverable agents.</p></article>
            </div>
          </div>
        </section>

        <section id="architecture" className="section">
          <div className="container">
            <div className="architecture">
              <div className="architecture-top">
                <div>
                  <div className="section-kicker">Architecture</div>
                  <div className="arch-title">Developer → agent-kit → IPFS + Celo Registry → Discoverable Agent</div>
                </div>
                <div className="arch-caption">
                  A simple path from local developer tooling to verifiable on-chain agent identity. Keep this page honest: replace placeholders with real registry addresses and explorer links once deployed.
                </div>
              </div>
              <div className="architecture-body">
                <div className="arch-flow">
                  <div className="arch-node"><strong>Developer</strong><p>Uses the CLI or Go SDK to define agent identity, metadata, and services.</p><div className="arch-meta"><span className="tag">Go</span><span className="tag">CLI</span><span className="tag">SDK</span></div></div>
                  <div className="arch-arrow">→</div>
                  <div className="arch-node dark"><strong>agent-kit</strong><p>Builds metadata, publishes to IPFS, resolves networks, and speaks to registry/reputation contracts.</p><div className="arch-meta"><span className="tag">metadata</span><span className="tag">resolver</span></div></div>
                  <div className="arch-arrow">→</div>
                  <div className="arch-node"><strong>IPFS + Celo</strong><p>Stores metadata off-chain and registers canonical identity and state on Celo mainnet.</p><div className="arch-meta"><span className="tag">ipfs://</span><span className="tag">42220</span></div></div>
                  <div className="arch-arrow">→</div>
                  <div className="arch-node"><strong>Discoverable Agent</strong><p>Other builders resolve owner, wallet, metadata, services, and reputation signals.</p><div className="arch-meta"><span className="tag">MCP</span><span className="tag">A2A</span><span className="tag">reputation</span></div></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="quickstart" className="section">
          <div className="container quickstart-grid">
            <div>
              <div className="section-kicker">Quickstart</div>
              <h2>Show the developer path in four commands.</h2>
              <p className="section-copy">
                The fastest way to communicate credibility is to show the expected workflow. This section should map directly to your README and docs.</p>
              <div className="steps">
                <div className="step"><div className="step-num">1</div><div><strong>Create metadata</strong><span>Generate a local JSON document for the agent and its service endpoints.</span></div></div>
                <div className="step"><div className="step-num">2</div><div><strong>Publish to IPFS</strong><span>Pin metadata and return a content-addressed URI.</span></div></div>
                <div className="step"><div className="step-num">3</div><div><strong>Register on Celo</strong><span>Write the agent identity and metadata URI to the registry.</span></div></div>
                <div className="step"><div className="step-num">4</div><div><strong>Resolve and verify</strong><span>Read owner, wallet, services, metadata, and reputation signals.</span></div></div>
              </div>
            </div>
            <div className="code-panel">
              <div className="terminal-top">
                <div className="traffic"><span /><span /><span /></div>
                <div className="terminal-label">copy-paste flow</div>
              </div>
              <div className="code-body">
                <pre>
                  <span className="cmd">$</span> agent-kit create \{"\n"}
                  {"  "}<span className="flag">--name</span> <span className="str">&quot;Celo Yield Agent&quot;</span> \{"\n"}
                  {"  "}<span className="flag">--description</span> <span className="str">&quot;Example registered Celo agent&quot;</span> \{"\n"}
                  {"  "}<span className="flag">--service</span> <span className="str">&quot;MCP:https://agent.example/mcp&quot;</span>{"\n\n"}
                  <span className="cmd">$</span> agent-kit publish ./agent.json --provider pinata{"\n"}
                  <span className="ok">✓</span> ipfs://bafybeigdyrzt...{"\n\n"}
                  <span className="cmd">$</span> agent-kit register \{"\n"}
                  {"  "}--network celo \{"\n"}
                  {"  "}--metadata ipfs://bafybeigdyrzt...{"\n"}
                  <span className="ok">✓</span> tx: 0xabc...123{"\n\n"}
                  <span className="cmd">$</span> agent-kit resolve eip155:42220:0xRegistry:1{"\n"}
                  <span className="ok">✓</span> owner: 0xOwner...{"\n"}
                  <span className="ok">✓</span> services: MCP, A2A
                </pre>
              </div>
            </div>
          </div>
        </section>

        <section id="mainnet" className="section">
          <div className="container">
            <div className="section-head">
              <div className="section-kicker">Mainnet evidence</div>
              <h2>Make the grant review easy to verify.</h2>
              <p className="section-copy">
                When the registry and demo agent are live, this section becomes the proof packet: contract address, agent reference, metadata URI, and explorer transactions.
              </p>
            </div>
            <div className="evidence">
              <div className="evidence-card">
                <h3>Celo Mainnet Demo</h3>
                <p>Replace these placeholders with real deployment data before submitting the grant application.</p>
                <div className="evidence-list">
                  <div className="evidence-row"><span className="label">Network</span><span className="mono">Celo Mainnet / 42220</span><span className="status">Ready</span></div>
                  <div className="evidence-row"><span className="label">Registry</span><span className="mono placeholder">0xRegistryAddress</span><span className="placeholder">add link</span></div>
                  <div className="evidence-row"><span className="label">Agent Ref</span><span className="mono placeholder">eip155:42220:0xRegistry:1</span><span className="placeholder">add link</span></div>
                  <div className="evidence-row"><span className="label">Metadata</span><span className="mono placeholder">ipfs://bafy...</span><span className="placeholder">add link</span></div>
                </div>
              </div>
              <div className="evidence-card light">
                <h3>Transaction checklist</h3>
                <p>Show verifiable activity without forcing reviewers to inspect the repo first.</p>
                <div className="evidence-list">
                  <div className="evidence-row"><span className="label">Register Agent</span><span className="mono placeholder">0x...</span><span className="placeholder">Explorer</span></div>
                  <div className="evidence-row"><span className="label">Update Metadata</span><span className="mono placeholder">0x...</span><span className="placeholder">Explorer</span></div>
                  <div className="evidence-row"><span className="label">Submit Feedback</span><span className="mono placeholder">0x...</span><span className="placeholder">Explorer</span></div>
                  <div className="evidence-row"><span className="label">Resolve Demo</span><span className="mono placeholder">docs/example</span><span className="placeholder">Docs</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <div className="section-kicker">Documentation</div>
              <h2>Docs that make the infrastructure inspectable.</h2>
              <p className="section-copy">
                For an infra grant, documentation is part of the product. These cards should link to real pages as you build the docs.
              </p>
            </div>
            <div className="doc-grid">
              <a className="doc-card" href="#"><h3>Quickstart</h3><p>Install the CLI, create metadata, publish, register, and resolve an agent.</p><div className="arrow">Read guide →</div></a>
              <a className="doc-card" href="#"><h3>Metadata schema</h3><p>Understand fields for identity, services, images, and canonical references.</p><div className="arrow">View schema →</div></a>
              <a className="doc-card" href="#"><h3>Celo registry</h3><p>Network config, contract addresses, registration, reads, and resolver usage.</p><div className="arrow">Open docs →</div></a>
              <a className="doc-card" href="#"><h3>Reputation</h3><p>Submit and read feedback events for trust and agent quality signals.</p><div className="arrow">See example →</div></a>
            </div>
          </div>
        </section>

        <section id="grant-fit" className="section">
          <div className="container">
            <div className="grant-band">
              <div>
                <div className="section-kicker">Grant fit</div>
                <h2>Built as public infrastructure, not a single agent app.</h2>
                <p>
                  agent-kit gives Celo builders a reusable Go SDK and CLI for agent identity, metadata, discovery, registry interactions, and reputation flows. The goal is to make the agent economy easier to build on, verify, and extend.
                </p>
                <div className="hero-actions">
                  <a className="btn btn-accent" href="#mainnet">Review mainnet proof</a>
                  <a className="btn btn-ghost" href="https://github.com/ronexlemon/agent-kit" target="_blank" rel="noreferrer">Inspect repository</a>
                </div>
              </div>
              <div className="fit-list">
                <div className="fit-item"><span className="check">✓</span><span>Reusable developer tooling for Go builders.</span></div>
                <div className="fit-item"><span className="check">✓</span><span>Celo-native registration and resolver workflows.</span></div>
                <div className="fit-item"><span className="check">✓</span><span>Open-source code, examples, and public documentation.</span></div>
                <div className="fit-item"><span className="check">✓</span><span>Designed for verifiable mainnet activity and explorer evidence.</span></div>
                <div className="fit-item"><span className="check">✓</span><span>Aligned with ERC-8004-style metadata and agent discovery.</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <div className="section-kicker">Roadmap</div>
              <h2>Keep the first version focused.</h2>
              <p className="section-copy">
                The sandbox can come later. For the application, the homepage should emphasize the SDK, CLI, docs, and mainnet proof.
              </p>
            </div>
            <div className="roadmap">
              <div className="milestone-card now">
                <h3>Now</h3>
                <p>The submission-ready scope.</p>
                <ul>
                  <li>Core Go SDK packages</li>
                  <li>CLI create/publish/register/resolve</li>
                  <li>IPFS publishing</li>
                  <li>Celo network resolution</li>
                  <li>Public docs and homepage</li>
                </ul>
              </div>
              <div className="milestone-card">
                <h3>Next</h3>
                <p>The immediate post-grant expansion.</p>
                <ul>
                  <li>Reputation examples</li>
                  <li>Self Agent ID alignment guide</li>
                  <li>Mainnet demo agent</li>
                  <li>CI-tested example flows</li>
                  <li>More registry adapters</li>
                </ul>
              </div>
              <div className="milestone-card">
                <h3>Later</h3>
                <p>Useful, but not required for the first grant proof.</p>
                <ul>
                  <li>Hosted resolver API</li>
                  <li>Web sandbox</li>
                  <li>Agent explorer</li>
                  <li>Interactive metadata builder</li>
                  <li>Agent-to-agent test environment</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer w-full">
        <div className="container footer-row">
          <div className="brand"><span className="brand-mark">&gt;_</span><span>agent-kit</span></div>
          <div className="footer-links">
            <a href="#quickstart">Quickstart</a>
            <a href="#architecture">Architecture</a>
            <a href="#mainnet">Mainnet Proof</a>
            <a href="https://github.com/ronexlemon/agent-kit" target="_blank" rel="noreferrer">GitHub</a>
          </div>
          <div>Open-source Go infrastructure for Celo’s agent economy.</div>
        </div>
      </footer>
    </div>
  );
}