import Certifications from '@/components/certifications';
import Experience from '@/components/experience/experience';
import Hero from '@/components/hero';
import Process from '@/components/process';
import Projects from '@/components/projects';
import Services from '@/components/services';
import Stacks from '@/components/stacks';

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-32 px-10 pt-28">
      <Hero />
      <Experience />
      <Projects />
      <Services />
      <Process />
      <Stacks />
      <Certifications />
    </main>
  );
}
