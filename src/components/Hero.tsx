import { profile } from "@/data/profile";
import type { Essay } from "@/lib/types";
import { getAudience } from "@/lib/stats";
import { CountUp } from "@/components/CountUp";
import { DecryptedText } from "@/components/DecryptedText";
import { PathsChart } from "@/components/PathsChart";
import { SpotlightPanel } from "@/components/SpotlightPanel";
import { SquaresField } from "@/components/SquaresField";
import { WordReveal } from "@/components/WordReveal";

export async function Hero({ latest }: { latest: Essay | null }) {
  const f = profile.ledgerFigures;
  const a = await getAudience();
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pb-20 pt-14 md:pb-28 md:pt-24">
      <div aria-hidden="true" className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]">
        <SquaresField />
      </div>
      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 md:px-10 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-7">
          <p className="hud inline-flex items-center gap-2 rounded-sm border border-rule bg-surface/70 px-3 py-1.5">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ok" />
            Open to internships in IB, PE, VC and consulting
          </p>
          <h1 id="hero-title" className="mt-8 font-serif text-[clamp(3.25rem,10vw,7.5rem)] font-light leading-[0.94]">
            <DecryptedText text="Abhimanyu" />
            <br />
            <DecryptedText text="Patel" />
          </h1>
          <p className="mt-6 max-w-[60ch] font-sans text-sm text-muted">{profile.roleLine}</p>
          <WordReveal text={profile.positioning} className="mt-8 max-w-[34ch] font-serif text-2xl leading-snug md:text-3xl" />
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-solid">Projects</a>
            <a href="#writing" className="btn btn-line">Writing</a>
            <a href={profile.resumeHref} download className="btn btn-line">Resume (PDF)</a>
          </div>
        </div>

        {/* Instrument panel: left lane is what I compute, right lane is what I compose. */}
        <div className="lg:col-span-5">
          <SpotlightPanel className="bg-surface/85 backdrop-blur">
            <div role="group" aria-label="Two lanes of work: what I compute and what I compose">
              <div className="grid grid-cols-2 border-b border-rule hud">
                <div className="flex items-center gap-2 px-4 py-2.5"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />Computed</div>
                <div className="ledger-divide flex items-center gap-2 px-4 py-2.5"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ok" />Composed</div>
              </div>
              <div className="grid grid-cols-2">
                <Cell><Figure><CountUp to={f.banks.value} delay={0.2} /></Figure><Label>listed companies valued by comps, DCF and LBO</Label></Cell>
                <Cell divide><Figure><CountUp to={a.subscribers.value} suffix={a.subscribers.suffix} delay={0.2} /></Figure><Label>subscribers to poet philosopher</Label></Cell>
              </div>
              <div className="grid grid-cols-2 border-t border-rule">
                <Cell><Figure><CountUp to={f.cpse.value} delay={0.45} /></Figure><Label>public-sector issuers scored for credit risk</Label></Cell>
                <Cell divide><Figure><CountUp to={a.followers.value} decimals={a.followers.decimals} suffix={a.followers.suffix} delay={0.45} /></Figure><Label>followers on Substack</Label></Cell>
              </div>
              <div className="grid grid-cols-2 border-t border-rule">
                <Cell><Figure><CountUp to={f.tests.value} delay={0.7} /></Figure><Label>automated tests behind one options pricer</Label></Cell>
                <Cell divide>
                  {latest ? (
                    <>
                      <p className="hud">Latest essay</p>
                      <a href={latest.link} target="_blank" rel="noopener noreferrer" className="link mt-1 block font-serif text-lg leading-snug">{latest.title}</a>
                    </>
                  ) : (
                    <>
                      <p className="hud">Essays on</p>
                      <p className="mt-1 font-serif text-lg leading-snug">philosophy, political history and culture</p>
                    </>
                  )}
                </Cell>
              </div>
            </div>
          </SpotlightPanel>
          <PathsChart />
          <p className="hud mt-3">The last entry on the right updates itself from the newsletter.</p>
        </div>
      </div>
    </section>
  );
}

function Cell({ children, divide = false }: { children: React.ReactNode; divide?: boolean }) {
  return <div className={`p-4 ${divide ? "ledger-divide" : ""}`}>{children}</div>;
}
function Figure({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-3xl font-medium text-accent md:text-4xl">{children}</p>;
}
function Label({ children }: { children: React.ReactNode }) {
  return <p className="mt-1 font-sans text-sm leading-snug text-muted">{children}</p>;
}
