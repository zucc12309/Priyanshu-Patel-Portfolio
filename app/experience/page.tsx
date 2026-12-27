import Link from "next/link";
import { profile, work } from "@/lib/data";
import "../review.css";
export const metadata = { title: "Business analysis at Digit Life Insurance" };
export default function Experience() {
  return (
    <main className="folio">
      <header>
        <Link href="/" className="mark">
          PP<span>.</span>
        </Link>
        <nav>
          <Link href="/#projects">Work</Link>
          <a href={profile.resume} download>
            Download CV
          </a>
        </nav>
      </header>
      <article className="story">
        <small>{work.company} · {work.period}</small>
        <h1>
          Business <em>analysis</em>
        </h1>
        <p>
          {work.joined} In June 2026, I became an {work.title}.
          I work on Group Life products supporting a ₹1,500+ crore premium
          portfolio and more than two lakh transactions a month.
        </p>
        <p>
          I received Digit’s Tech Titan Award for my contribution to technology
          and product delivery. I write BRDs, SRS documents and user stories,
          and carry requirements through gap analysis, schema design, UAT and
          release.
        </p>
        <h2>Where does a policy get stuck?</h2>
        <p>
          I use SQL to spot patterns in failed transactions and check API logs
          with engineers to trace the cause. I work with 10–12 stakeholders to
          agree on what needs to change and translate those decisions into user
          stories, API contracts and validation rules.
        </p>
        <h2>How I checked the changes</h2>
        <p>
          I worked with the team on 80+ user acceptance tests. We reduced
          post-release defects by 40%. I also implemented 10+ business rules
          that improved accuracy by 18% and cut manual effort by 30%.
        </p>
        <h2>Finance and computer science</h2>
        <p>
          I graduated from MPSTME, Mumbai in 2025 with an MBA in Finance and a
          B.Tech in Computer Science. In 2024 I was a finalist in the EY Young
          Leaders business case competition.
        </p>
        <h2>Earlier work</h2>
        <p>
          At BHEL (May to August 2024), I worked on invoice reconciliation in
          Oracle ERP and built reporting dashboards in Excel. Before that, at
          MANIT Bhopal, I trained and evaluated a convolutional neural network
          for cancer diagnosis. My model achieved approximately 89% accuracy on
          the dataset I evaluated during my May to July 2023 internship.
        </p>
        <Link href="/projects/ridecompare">Explore RideCompare ↗</Link>
      </article>
    </main>
  );
}
