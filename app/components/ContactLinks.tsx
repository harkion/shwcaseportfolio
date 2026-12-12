export const emailHref = "mailto:gencfahrican@gmail.com";

export default function ContactLinks() {
  return (
    <div className="contact-links">
      <a href="https://github.com/harkion">GitHub</a>
      <a href="https://www.linkedin.com/in/genc-fahri-can/">LinkedIn</a>
      <a href={emailHref}>Email</a>
    </div>
  );
}
