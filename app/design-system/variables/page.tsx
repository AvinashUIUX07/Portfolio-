import type { Metadata } from "next";
import { all, booleans, dark, groups, numberCount, numbers, strings, total } from "../data";
import { Shell } from "../Shell";

export const metadata: Metadata = { title: "Figma variables", description: "Colour, number, string and boolean variables." };

export default function Page() {
  return (
    <Shell title="Figma variables" intro={`${total} variables of all four types: ${all.length} colour, ${numberCount} number, ${strings.length} string and ${booleans.length} boolean.`}>
        <h2 className="vars-type">Colour variables</h2>
        <p className="vars-note">Each row shows the Light value first, then the Dark value.</p>
        {groups.map((g) => (
          <section key={g.group}>
            <h3>{g.group} <small>{g.items.length} variables</small></h3>
            <ul>
              {g.items.map(([name, value]) => (
                <li key={name}><i style={{ background: value }} /><i style={{ background: dark[name] }} /><code>color/{name}</code><span>{value}<br />{dark[name]}</span></li>
              ))}
            </ul>
          </section>
        ))}

        <h2 className="vars-type">Number variables</h2>
        {numbers.map((g) => (
          <section key={g.group}>
            <h3>{g.group} <small>{g.items.length} variables</small></h3>
            <ul>
              {g.items.map(([name, value]) => (
                <li key={name}>
                  {g.group === "spacing" && <span className="vars-demo"><i className="bar" style={{ width: value / 2 }} /></span>}
                  {g.group === "radius" && <span className="vars-demo"><i className="box" style={{ borderRadius: value }} /></span>}
                  <code>{g.group}/{name}</code><span>{value}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section>
          <h2 className="vars-type">String variables</h2>
          <ul>{strings.map(([name, value]) => <li key={name}><code>{name}</code><span>{value}</span></li>)}</ul>
          <p className="vars-note">String variables hold text. They do not replace full typography styles.</p>
        </section>

        <section>
          <h2 className="vars-type">Boolean variables</h2>
          <ul>{booleans.map(([name, on]) => <li key={name}><code>{name}</code><span>{on ? "True" : "False"}</span><i className="vars-switch" data-on={on || undefined} /></li>)}</ul>
        </section>
    </Shell>
  );
}
