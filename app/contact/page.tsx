import ServiceDropdown from './dropdown';

export default function Contact() {
  return (
    <section className="mx-auto w-full max-w-3xl px-10 pt-12">
      <h3 className="text-text-heading pb-2 text-xl">Contact</h3>
      <p className="pb-6 text-sm font-medium">
        Have a project in mind? Tell me about it and I'll get back to you within
        one business day.
      </p>
      {/* <div className="pb-8"></div> */}
      <div className="border-border-line rounded-md border bg-white/3 px-6 py-6">
        <h3 className="text-text-highlight text-[16px]">
          Let's talk about your project
        </h3>
        <p className="pt-2 text-sm">
          Tell me what you're building and what it needs to do. I'll reply with
          questions, a rough approach, and next steps.
        </p>

        <div className="flex flex-row gap-4 pt-8">
          <div className="flex flex-1 flex-col">
            <label
              htmlFor="name"
              className="text-xs font-medium tracking-tight text-white/80 uppercase"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your name"
              className="text-text-highlight mt-1.5 w-full rounded-md border border-[#3A3A42] px-3.5 py-2.5 text-sm placeholder:text-sm placeholder:text-[#8A8A92] focus:border-white/86 focus:outline-none"
            />
          </div>

          <div className="flex flex-1 flex-col">
            <label
              htmlFor="email"
              className="text-xs font-medium tracking-tight text-white/80 uppercase"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="You@email.com"
              className="text-text-highlight mt-1.5 w-full rounded-md border border-[#3A3A42] px-3.5 py-2.5 text-sm placeholder:text-sm placeholder:text-[#8A8A92] focus:border-white/86 focus:outline-none"
            />
          </div>
        </div>
        <div className="mt-8 flex flex-1 flex-col">
          <ServiceDropdown />
        </div>
        <div className="mt-8 flex flex-1 flex-col">
          <div>
            <label
              htmlFor="email"
              className="text-xs font-medium tracking-tight text-white/80 uppercase"
            >
              Project Details
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="What you're building, who is it for, what isn't working today"
              rows={6}
              className="text-text-highlight mt-2 w-full resize-none rounded-md border border-[#3A3A42] px-3.5 py-2.5 text-sm outline-none placeholder:text-sm placeholder:text-[#8A8A92] focus:border-white/86"
            />
          </div>
          <span className="pt-1.5 text-xs">
            Links, references and rough ideas all help.
          </span>
        </div>
        <div className="mt-6 flex flex-row items-center">
          <div className="flex-1">
            <span className="text-xs">
              Prefer email? Write to{' '}
              <a
                href="mailto:jmlsoteyza.dev@gmail.com"
                className="text-white/80 transition-colors hover:text-white"
              >
                jmlsoteyza.dev@gmail.com
              </a>
            </span>
          </div>
          <div>
            <button className="rounded-md bg-white px-4 py-2 text-sm font-medium text-black">
              Send message!
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
