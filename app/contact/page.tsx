import ServiceDropdown from './dropdown';

export default function Contact() {
  return (
    <section className="mx-auto w-full max-w-3xl px-10 pt-16">
      <h3 className="text-text-heading pb-8 text-xl">Contact</h3>
      {/* <div className="pb-8"></div> */}
      <div className="border-border-line rounded-md border bg-white/3 px-6 py-8">
        <h3 className="text-text-highlight text-[16px]">
          Let's work together!
        </h3>
        <p className="pt-2 text-sm">
          Share the essentials and I’ll reply with next steps. The more context
          you include, the more useful my first response can be.
        </p>

        <div className="flex flex-row gap-4 pt-8">
          <div className="flex flex-1 flex-col">
            <label htmlFor="name" className="text-text-highlight text-sm">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your name"
              className="text-text-highlight mt-1.5 w-full rounded-md border border-[#3A3A42] px-4 py-3 text-sm placeholder:text-sm placeholder:text-[#8A8A92] focus:border-white/86 focus:outline-none"
            />
          </div>

          <div className="flex flex-1 flex-col">
            <label htmlFor="email" className="text-text-highlight text-sm">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="You@email.com"
              className="text-text-highlight mt-1.5 w-full rounded-md border border-[#3A3A42] px-4 py-3 text-sm placeholder:text-sm placeholder:text-[#66666F] focus:border-white/86 focus:outline-none"
            />
          </div>
        </div>
        <div className="mt-8 flex flex-1 flex-col">
          <ServiceDropdown />
        </div>
        <div className="mt-8 flex flex-1 flex-col">
          <div>
            <label htmlFor="email" className="text-text-highlight text-sm">
              Project Details
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="What you're building, who is it for, what isn't working today"
              rows={6}
              className="text-text-highlight mt-2 w-full resize-none rounded-md border border-[#3A3A42] px-4 py-3 text-sm outline-none placeholder:text-sm focus:border-white/86"
            />
          </div>
          <span className="pt-1 text-[13px]">
            Links, references and rough ideas all help.
          </span>
        </div>
        <div className="flex">
          <div>
            <button>Send message!</button>
          </div>
          <div></div>
        </div>
      </div>
    </section>
  );
}
