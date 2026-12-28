import { EMAIL, INSTAGRAM_URL } from "../data/contact";

export default function ContactLinks({ className }) {
  return (
    <div className={className}>
      Talk to us.
      <br />
      <a href={`mailto:${EMAIL}`}>Email</a> /{" "}
      <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
        Instagram
      </a>
    </div>
  );
}
