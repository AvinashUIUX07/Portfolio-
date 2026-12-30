import type { Metadata } from "next";
import { modes, text } from "../data";
import { Shell } from "../Shell";

export const metadata: Metadata = { title: "Light and dark modes", description: "The same variables with a light and a dark value." };

export default function Page() {
  return (
    <Shell title="Light and dark modes" intro={"One set of variables, two values each."}>
        <section>
          <div className="vars-modes">
            {modes.map((mode) => (
              <figure key={mode.name}>
                <figcaption>{mode.name} mode</figcaption>
                <div className="vars-screen" style={mode.vars}>
                  <nav><b>{text["app/name"]}</b><span>Home</span><span>Settings</span></nav>
                  <div className="vars-body">
                    <h3>Dashboard</h3>
                    <p className="muted">Welcome back!</p>
                    <div className="vars-cards">
                      <div><span className="muted">Open tasks</span><b>24</b><em className="tag info">6 due this week</em></div>
                      <div><span className="muted">Completed</span><b>118</b><em className="tag success">On track</em></div>
                    </div>
                    <p className="vars-alert">Two tasks have no owner.</p>
                    <div className="vars-actions"><span className="btn primary">Primary button</span><span className="btn outline">Secondary</span></div>
                  </div>
                </div>
              </figure>
            ))}
          </div>
          <p className="vars-note">The same variable holds a different value in each mode, so switching the mode changes the theme.</p>
        </section>
    </Shell>
  );
}
