import { profile } from "@/lib/portfolio";
import { CopyEmail } from "@/components/copy-email";
export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <main id="content" className="contact">
      <h1>Contact</h1>
      <a className="email" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <CopyEmail />
      <div className="links">
        <a href={profile.github}>GitHub ↗</a>
        <a href={profile.linkedin}>LinkedIn ↗</a>
      </div>
    </main>
  );
}
