import { profile } from "@/data/portfolio";
import { Container } from "./ui";

export function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <Container className="flex flex-col gap-2 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <p>Pixel art escrito como código · Next.js, TypeScript y Tailwind CSS.</p>
      </Container>
    </footer>
  );
}
