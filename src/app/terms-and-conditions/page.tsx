import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions | Winners Chapel International Wisconsin",
  description:
    "Terms and Conditions for Winners Chapel International Wisconsin.",
};

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-white text-[#111]">
      <section className="bg-[#111] px-5 py-16 text-white sm:py-24">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-bold uppercase tracking-[3px] text-primary">
            Winners Chapel International Wisconsin
          </p>
          <h1 className="mt-4 text-4xl font-bold sm:text-5xl lg:text-6xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-5 max-w-2xl leading-7 text-white/70">
            Terms governing participation in our text message communication
            service.
          </p>
          <div className="mt-8 h-1 w-20 bg-primary" />
        </div>
      </section>

      <article className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
        <h2 className="text-2xl font-bold">
          Agreement to Receive Text Messages
        </h2>
        <div className="mt-5 space-y-5 text-sm leading-7 text-gray-600 sm:text-base">
          <p>
            By providing your mobile number and consenting to receive
            notifications via text message, you agree that Winners Chapel
            International Wisconsin (WCIW) may send you periodic SMS or MMS
            messages containing but not limited to important information,
            announcements, reminders, welfare and edifying messages.
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>You may receive up to 12 messages per month.</li>
            <li>
              You may unsubscribe at any time by texting the word STOP to{" "}
              <a
                className="font-semibold text-primary underline"
                href="sms:+14142848323"
              >
                (414) 284-8323
              </a>
              . You may receive a subsequent message confirming your opt-out
              request.
            </li>
            <li>
              For help, send the word HELP to{" "}
              <a
                className="font-semibold text-primary underline"
                href="sms:+14142848323"
              >
                (414) 284-8323
              </a>
              .
            </li>
            <li>Message and data rates may apply.</li>
            <li>
              United States participating carriers include AT&amp;T, T-Mobile®,
              Verizon Wireless, Sprint, Boost, U.S. Cellular®, MetroPCS®,
              InterOp, Cellcom, C Spire Wireless, Cricket, Virgin Mobile and
              others.
            </li>
            <li>
              You agree to notify us of any changes to your mobile number and
              update your record with us to reflect this change to remain
              subscribed.
            </li>
            <li>
              Data obtained from you in connection with this SMS service may
              include your cell phone number, your carrier’s name, and the date,
              time and content of your messages, as well as other information
              that you provide. We may use this information to contact you and
              to provide the services you request from us.
            </li>
            <li>
              By subscribing or otherwise using the service, you acknowledge and
              agree that we will have the right to change and/or terminate the
              service at any time, with or without cause and/or advance notice.
            </li>
          </ul>
          <p>
            If you have any questions, please contact WCIW at{" "}
            <a
              className="font-semibold text-primary underline"
              href="tel:+14143687753"
            >
              (414) 368-7753
            </a>{" "}
            or email{" "}
            <a
              className="font-semibold text-primary underline"
              href="mailto:winnerschapelwisconsin@gmail.com"
            >
              winnerschapelwisconsin@gmail.com
            </a>
            .
          </p>
          <h3 className="pt-2 font-bold text-[#222]">
            Will I be charged for the text messages I receive?
          </h3>
          <p>
            Though our messaging service provider will never charge you for the
            text messages you receive, depending on your phone plan, you may see
            some charges from your mobile provider. Please reach out to your
            wireless provider if you have questions about your text or data
            plan.
          </p>
        </div>

        <div className="mt-10 border-t border-gray-200 pt-8">
          <p className="text-sm text-gray-600">
            Please also read our{" "}
            <Link
              className="font-semibold text-primary underline"
              href="/privacy-policy"
            >
              Privacy Policy
            </Link>
            .
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex bg-[#111] px-6 py-3 text-sm font-bold text-white transition hover:bg-primary"
          >
            Back to Home
          </Link>
        </div>
      </article>
    </main>
  );
}
