
interface WelcomeSectionProps {
  name: string;
}

export default function WelcomeSection({
  name,
}: WelcomeSectionProps) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
        Welcome back, {name} 👋
      </h2>

      <p className="max-w-2xl text-sm leading-6 text-zinc-400">
        Here's an overview of your portfolio. Keep building,
        improving, and showcasing your professional journey.
      </p>
    </section>
  );
}
