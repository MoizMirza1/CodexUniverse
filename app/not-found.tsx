import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-brand-black pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-blue/20 blur-[110px]"
      />
      <Container className="relative z-10 text-center">
        <p className="text-7xl font-bold tracking-tight text-brand-blue sm:text-9xl">
          404
        </p>
        <h1 className="mt-4 text-2xl font-bold text-white sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-[15px] text-white/70 sm:text-base">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back to Codex Universe.
        </p>
        <div className="mt-8 flex justify-center">
          <PillButton href="/" variant="white">
            Back to Home
          </PillButton>
        </div>
      </Container>
    </section>
  );
}
