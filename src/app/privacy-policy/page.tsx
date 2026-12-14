import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Winners Chapel International Wisconsin",
  description: "Privacy Policy for Winners Chapel International Wisconsin.",
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-b border-gray-200 py-8 last:border-b-0">
      <h2 className="text-xl font-bold text-[#111] sm:text-2xl">{title}</h2>
      <div className="mt-4 space-y-4 text-sm leading-7 text-gray-600 sm:text-base">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white text-[#111]">
      <section className="bg-[#111] px-5 py-16 text-white sm:py-24">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-bold uppercase tracking-[3px] text-primary">
            Winners Chapel International Wisconsin
          </p>
          <h1 className="mt-4 text-4xl font-bold sm:text-5xl lg:text-6xl">
            Privacy Policy
          </h1>
          <p className="mt-5 max-w-2xl leading-7 text-white/70">
            Information about data collected and how it may be used and shared.
          </p>
          <div className="mt-8 h-1 w-20 bg-primary" />
        </div>
      </section>

      <article className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
        <Section title="Data">
          <p>
            Our service providers may collect personal and activity data, which may
            be linked. Technologies like cookies (small files stored on your browser),
            web beacons, or unique device identifiers to identify your computer or
            device may be used to deliver a better experience. Our systems may also
            log information like your browser, operating system and IP address.
          </p>
          <p>
            We also may collect personally identifiable information that you provide
            to us, such as your name, address, phone number or email address. Our
            systems may associate this personal information with your activities in
            the course of providing service to you (such as pages you view or things
            you click on or search for).
          </p>
          <p>
            We do not knowingly contact or collect personal information from children
            under 13. If you believe we have inadvertently collected such information,
            please contact us so we can promptly obtain parental consent or remove
            the information.
          </p>
        </Section>

        <Section title="Location">
          <p>
            Our service providers may collect and share anonymous location data
            including the geographic location of your computer or device to customize
            and improve service delivered to you. This location data is collected
            anonymously in a form that does not personally identify you. We may
            obtain your consent on your first use of the service.
          </p>
        </Section>

        <Section title="Access">
          <p>
            You can request to see or delete your personally identifiable information
            we have stored, such as your name, address, email or phone number. You can
            do so by contacting us by email to request to see or delete this
            information.
          </p>
        </Section>

        <Section title="Deletion">
          <p>We may keep data indefinitely.</p>
        </Section>

        <Section title="Sharing">
          <p>We may share personal data with companies we trust.</p>
          <p>
            We may share personally identifiable information (such as name, address,
            email or phone) with trusted partners in order to provide you with
            relevant information or services.
          </p>
          <p>
            No mobile information will be shared with third parties/affiliates for
            marketing/promotional purposes.
          </p>
        </Section>

        <Section title="Contact">
          <p>You can ask privacy questions.</p>
          <p>
            If you have any questions or concerns about our privacy policies, please
            contact us at{" "}
            <a className="font-semibold text-primary underline" href="mailto:winnerschapelwisconsin@gmail.com">
              winnerschapelwisconsin@gmail.com
            </a>.
          </p>
        </Section>

        <Section title="Vendors">
          <p>
            Service providers access data on our behalf. In order to serve you, we may
            share your personal and anonymous information with other companies,
            including vendors and contractors. Their use of information is limited
            to these purposes, and subject to agreements that require them to keep
            the information confidential. Our vendors provide assurance that they
            take reasonable steps to safeguard the data they hold on our behalf,
            although data security cannot be guaranteed.
          </p>
          <p>Analytics providers access data on our behalf.</p>
          <p>
            Analytics companies may access anonymous data (such as your IP address
            or device ID) to help us understand how our services are used. They use
            this data solely on our behalf. They do not share it except in aggregate
            form; no data is shared as to any individual user.
          </p>
        </Section>

        <Section title="Special Situations">
          <p>Special situations may require disclosure of your data.</p>
          <p>
            To operate the service, we also may make identifiable and anonymous
            information available to third parties in these limited circumstances:
            (1) with your express consent, (2) when we have a good faith belief it is
            required by law, or (3) when we have a good faith belief it is necessary
            to protect our rights or property. Your consent will not be required for
            disclosure in these cases, but we will attempt to notify you, to the
            extent permitted by law to do so.
          </p>
        </Section>

        <Section title="More">
          <p>Our privacy policy may change from time to time.</p>
        </Section>

        <div className="mt-10 border-t border-gray-200 pt-8">
          <p className="text-sm text-gray-600">
            For SMS terms, please read our{" "}
            <Link className="font-semibold text-primary underline" href="/terms-and-conditions">
              Terms &amp; Conditions
            </Link>.
          </p>
          <p className="mt-3 text-sm">
            <a className="font-semibold text-primary underline" href="mailto:winnerschapelwisconsin@gmail.com">
              winnerschapelwisconsin@gmail.com
            </a>
          </p>
          <Link href="/" className="mt-8 inline-flex bg-[#111] px-6 py-3 text-sm font-bold text-white transition hover:bg-primary">
            Back to Home
          </Link>
        </div>
      </article>
    </main>
  );
}
