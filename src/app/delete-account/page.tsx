import Link from "next/link";

const CONTACT_EMAIL = "nishul@gamifiedaptitude.com";

export default function DeleteAccountPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Delete your Blync account</h1>
      <p className="mt-4 text-muted-foreground">
        You can permanently delete your Blync account and the data linked to it at any time.
        This applies to the Blync Android app (com.nishuldhakar.blync) and the website, which
        share one account.
      </p>

      <h2 className="mt-10 text-xl font-semibold">In the Android app</h2>
      <ol className="mt-3 list-decimal space-y-1 pl-6 text-muted-foreground">
        <li>Open Blync and sign in.</li>
        <li>Tap the profile icon to open Account.</li>
        <li>Tap Delete account and confirm.</li>
      </ol>

      <h2 className="mt-10 text-xl font-semibold">On the website</h2>
      <ol className="mt-3 list-decimal space-y-1 pl-6 text-muted-foreground">
        <li>
          Sign in at{" "}
          <Link href="/login" className="underline">
            gamifiedaptitude.com
          </Link>
          .
        </li>
        <li>Go to Dashboard, then Settings.</li>
        <li>Choose Delete account and confirm.</li>
      </ol>

      <h2 className="mt-10 text-xl font-semibold">What is deleted</h2>
      <p className="mt-3 text-muted-foreground">
        Your profile (name, email, picture), sign-in sessions and linked Google sign-in, game
        scores, streaks, daily attempt counts and subscription records are permanently removed
        from our database straight away. This cannot be undone. If you have an active Pro
        subscription, cancel it first so it does not renew.
      </p>

      <h2 className="mt-10 text-xl font-semibold">What is kept</h2>
      <p className="mt-3 text-muted-foreground">
        If you paid for Pro, we keep the payment record (including the email and phone number used
        to pay) for accounting, refunds and disputes, and Razorpay keeps its own records as
        required by law. We also keep a log of update emails sent to your address. Optional
        profile details and settings saved on the website are removed when you delete on the
        website. If you delete in the app, email us and we will remove them.
      </p>

      <h2 className="mt-10 text-xl font-semibold">Cannot sign in?</h2>
      <p className="mt-3 text-muted-foreground">
        Email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
          {CONTACT_EMAIL}
        </a>{" "}
        from the address registered on your account and we will delete the account within 7 days.
      </p>

      <p className="mt-10 text-sm text-muted-foreground">
        See also our{" "}
        <Link href="/privacy-policy" className="underline">
          Privacy Policy
        </Link>
        .
      </p>
    </main>
  );
}
