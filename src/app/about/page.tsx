import Image from "next/image";
import { profile } from "@/lib/portfolio";
export const metadata = { title: "About" };

export default function About() {
  return (
    <main className="bio" id="content">
      <Image
        className="portrait"
        src={profile.photo}
        width={460}
        height={460}
        alt="Sergio in Dubai"
        loading="eager"
      />
      <section>
        <h1>{profile.fullName}</h1>
        <p>
          I’m a computer science engineer. I’ve built websites for a recording
          studio in Gran Canaria and a meal delivery service, a SQL extension
          for VS Code, and a desktop app for training image classifiers.
        </p>
        <div className="links">
          <a href="/projects/">Project index</a>
          <a href={profile.github}>GitHub ↗</a>
          <a href="/contact/">Contact ↗</a>
        </div>
      </section>
    </main>
  );
}
