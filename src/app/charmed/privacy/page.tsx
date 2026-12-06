import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Charmed — Privacy Policy",
  description: "Privacy policy for the Charmed app by Formio Labs.",
};

const heading =
  "font-display mt-10 text-xl font-semibold tracking-tight text-stone-900 sm:text-2xl";
const para = "mt-4 text-lg leading-relaxed text-stone-600";
const list =
  "mt-4 list-disc space-y-2 pl-5 text-lg leading-relaxed text-stone-600 marker:text-violet-600";
const link =
  "text-violet-600 underline underline-offset-2 hover:text-violet-700";
const strong = "font-semibold text-stone-800";

export default function CharmedPrivacyPage() {
  return (
    <>
      <h1 className="font-display text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
        Charmed Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-stone-500">
        Last updated: December 6, 2026
      </p>

      <p className={para}>
        Charmed (&ldquo;the App&rdquo;) is operated by Formio Labs Inc.
        (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;). The App lets you
        collect digital charms, decorate physical products with them, and order
        those products printed and shipped to you. This policy explains what
        information we collect, how we use it, and the choices you have.
      </p>
      <p className={para}>
        If you have any questions, contact us at{" "}
        <a className={link} href="mailto:charlie@formiolabs.com">
          charlie@formiolabs.com
        </a>
        .
      </p>

      <h2 className={heading}>Information We Collect</h2>
      <p className={para}>
        <span className={strong}>
          Information you provide when you place an order.
        </span>{" "}
        To fulfill and ship a physical product, we collect the shipping details
        you enter in the order form: your full name, email address, and shipping
        address (street, city, province or state, and postal or ZIP code). We
        ship to Canada and the United States, and the App also keeps the shipping
        country you choose so it can show the products and prices for where you
        live. At checkout you can optionally tell us how you heard about
        Charmed. We store your answer with your order and use it only to
        understand which channels bring us customers.
      </p>
      <p className={para}>
        <span className={strong}>The design you create.</span> The product design
        you assemble in the App (the arrangement of charms on your selected
        product) is saved as an image so it can be printed on your order.
      </p>
      <p className={para}>
        <span className={strong}>Payment information.</span> Payments are
        processed by our payment provider,{" "}
        <a
          className={link}
          href="https://stripe.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Stripe
        </a>
        . Your card number and payment credentials are entered on Stripe&rsquo;s
        secure checkout and are handled by Stripe &mdash; <em>we never receive or
        store your full card details</em>. We receive a confirmation of payment
        and limited transaction details (such as amount, currency, and tax) to
        record your order.
      </p>
      <p className={para}>
        <span className={strong}>In-app purchases.</span> Coin packs are sold
        through Apple&rsquo;s in-app purchase system. Apple processes the
        transaction, and <em>we never receive or store your payment details</em>.
        When a purchase completes, the App sends Apple&rsquo;s signed transaction
        receipt to our server so we can verify it, and we store a purchase record
        containing Apple&rsquo;s transaction identifier, the product you bought,
        the number of coins granted, the store environment, and a timestamp. We
        use that record to grant your coins, to prevent the same purchase from
        being redeemed more than once, and to resolve support questions about a
        purchase.
      </p>
      <p className={para}>
        <span className={strong}>Usage and analytics data.</span> We use Google
        Firebase Analytics to understand how the App is used and to improve it.
        This includes app interactions (such as screens viewed and actions
        taken), your device type and operating system version, app version, a
        randomly generated identifier assigned to your app installation, and the
        shipping country you choose when you select or order a product. When you
        make an in-app purchase, we also send purchase details to Firebase
        Analytics: the product purchased, its price and currency, and
        Apple&rsquo;s transaction identifier. Analytics may infer approximate
        (city/region-level) location from your IP address. We do{" "}
        <span className={strong}>not</span> attach your name, email, or address to
        analytics data.
      </p>
      <p className={para}>
        <span className={strong}>Advertising measurement.</span> To understand
        whether our ads work, the App includes a measurement tool from{" "}
        <a
          className={link}
          href="https://www.singular.net/privacy-policy/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Singular
        </a>
        . It collects an identifier Apple assigns to the App on your device
        (which is not shared with other companies&rsquo; apps), your device type
        and operating system version, the App version, your IP address (used to
        infer approximate location), when the App was installed and opened, and
        a small set of in-app events: claiming free coins, your first spin,
        completing and placing your first charm, submitting a design, opening
        checkout, and completed purchases, including their amount and currency.
        We share this event information with the advertising platforms we run
        campaigns on, so they can report on and improve our ads. We do{" "}
        <span className={strong}>not</span> attach your name, email, or address
        to it, we do not ask for permission to track you, we do not access your
        device&rsquo;s advertising identifier, and we do not use fingerprinting.
        Ad results are measured through privacy-preserving methods: Apple&rsquo;s
        SKAdNetwork and AdAttributionKit, and Meta&rsquo;s Aggregated Event
        Measurement, which report on campaigns in aggregate. Test purchases made
        during development are not sent.
      </p>
      <p className={para}>
        <span className={strong}>Anonymous account identifier.</span> When you
        first launch the App, we create an anonymous account through Firebase
        Authentication. This is an anonymous identifier used to securely associate
        your orders and uploaded designs with your installation. It is not linked
        to a name, email, or social login unless you choose to sign in to such an
        account in the future.
      </p>
      <p className={para}>
        <span className={strong}>Your age range, where the law requires it.</span>{" "}
        Some U.S. state laws require apps to check a user&rsquo;s age through the
        App Store. Where Apple tells the App that such a law applies to you, the
        App asks Apple for your age range. The App uses it on your device only to
        apply those laws: to stop users under 13 and, where required, to ask a
        parent to approve significant updates. We do{" "}
        <span className={strong}>not</span> store your age range, send it to our
        servers or to analytics or advertising tools, or share it with anyone.
      </p>
      <p className={para}>
        <span className={strong}>Apple download record, where the law requires it.</span>{" "}
        For the same users, the App sends Apple&rsquo;s signed record of your
        download to our server, and we store its identifier with your anonymous
        account. We use it only to identify your account when Apple tells us
        that a parent has withdrawn consent for the App.
      </p>

      <h2 className={heading}>How We Use Your Information</h2>
      <ul className={list}>
        <li>To create, process, fulfill, and ship your product orders.</li>
        <li>To process payments and calculate applicable sales tax.</li>
        <li>
          To verify in-app purchases with Apple and grant the coins you bought.
        </li>
        <li>
          To send you transactional emails, such as an order or payment
          confirmation.
        </li>
        <li>To operate, maintain, secure, and improve the App.</li>
        <li>To measure how well our advertising works.</li>
        <li>
          To detect, prevent, and address fraud, abuse, or technical issues.
        </li>
        <li>
          To comply with our legal, accounting, and tax-reporting obligations,
          including U.S. state laws that require app age checks and parental
          consent.
        </li>
      </ul>

      <h2 className={heading}>How We Share Your Information</h2>
      <p className={para}>
        We share information only with the service providers needed to run the
        App and fulfill your orders, and with the advertising platforms we use,
        as described below. We do <span className={strong}>not</span> sell your
        personal information. We do <span className={strong}>not</span> track
        you across other companies&rsquo; apps and websites, and we do{" "}
        <span className={strong}>not</span> use your information to show you
        ads.
      </p>
      <ul className={list}>
        <li>
          <span className={strong}>Apple</span> &mdash; in-app purchase
          processing. Apple handles the payment and card details for coin
          purchases and provides us with a signed record of the transaction (
          <a
            className={link}
            href="https://www.apple.com/legal/privacy/"
            target="_blank"
            rel="noopener noreferrer"
          >
            privacy policy
          </a>
          ).
        </li>
        <li>
          <span className={strong}>Stripe</span> &mdash; payment processing and
          sales-tax calculation. We share your name, email address, and shipping
          address so Stripe can calculate the tax for where your order ships (
          <a
            className={link}
            href="https://stripe.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            privacy policy
          </a>
          ).
        </li>
        <li>
          <span className={strong}>Google Firebase</span> &mdash; app backend,
          order storage, design-image storage, anonymous authentication, and
          analytics (
          <a
            className={link}
            href="https://firebase.google.com/support/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            privacy &amp; security
          </a>
          ).
        </li>
        <li>
          <span className={strong}>Printful</span> &mdash; print-on-demand
          production and shipping. We share the shipping name, address, and the
          design image needed to produce and deliver your order (
          <a
            className={link}
            href="https://www.printful.com/policies/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            privacy policy
          </a>
          ).
        </li>
        <li>
          <span className={strong}>Singular</span> &mdash; advertising
          measurement. Receives the device and in-app event information
          described above, and passes it to the advertising platforms we use (
          <a
            className={link}
            href="https://www.singular.net/privacy-policy/"
            target="_blank"
            rel="noopener noreferrer"
          >
            privacy policy
          </a>
          ).
        </li>
        <li>
          <span className={strong}>Advertising platforms</span> &mdash; currently
          Meta (Facebook and Instagram). They receive install and in-app event
          information through Singular, not your name, email, or address, so
          they can report on and improve our ads (
          <a
            className={link}
            href="https://www.facebook.com/privacy/policy/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Meta privacy policy
          </a>
          ). We will update this list when we start advertising with another
          platform.
        </li>
        <li>
          <span className={strong}>Resend</span> &mdash; sending transactional
          order and confirmation emails (
          <a
            className={link}
            href="https://resend.com/legal/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            privacy policy
          </a>
          ).
        </li>
      </ul>
      <p className={para}>
        We may also disclose information if required by law or to protect our
        rights, users, or the public.
      </p>

      <h2 className={heading}>Data Retention</h2>
      <p className={para}>
        We retain order and transaction records (including shipping details) for
        as long as needed to fulfill the order and to meet our legal, tax, and
        accounting obligations. Design images are retained to support order
        fulfillment and reprints. Analytics data is retained according to our
        analytics provider&rsquo;s default retention settings. You may request
        deletion of your personal information as described below.
      </p>

      <h2 className={heading}>Your Choices and Rights</h2>
      <p className={para}>
        Subject to applicable law (including Canada&rsquo;s Personal Information
        Protection and Electronic Documents Act, PIPEDA, and the privacy laws of
        your U.S. state where they apply), you may request access
        to, correction of, or deletion of the personal information we hold about
        you. To make a request, email us at{" "}
        <a className={link} href="mailto:charlie@formiolabs.com">
          charlie@formiolabs.com
        </a>
        . We will respond within a reasonable time.
      </p>

      <h2 className={heading}>Children&rsquo;s Privacy</h2>
      <p className={para}>
        Charmed is for people aged 13 and older and is rated 13+ on the App
        Store. It is not directed to children, and we do not knowingly collect
        personal information from children under the age of 13.
      </p>
      <p className={para}>
        Where Apple&rsquo;s age check tells the App that a user is under 13, the
        App shows a 13+ screen instead of the game, and we delete what we hold
        about that user on our
        servers: unpaid orders, design images, the Apple download record, and
        the anonymous account. Records of paid orders are kept, as the
        payer&rsquo;s record, to meet our legal, tax, and accounting
        obligations, and in-app purchase records are kept with the link to the
        account removed, so a purchase can&rsquo;t be redeemed twice. Progress
        saved on the device itself stays there, so it comes back if the age was
        recorded wrongly and is corrected.
      </p>
      <p className={para}>
        If you believe a child has provided us with personal information, please
        contact us and we will delete it.
      </p>

      <h2 className={heading}>International Data Transfers</h2>
      <p className={para}>
        We use service providers (including Stripe, Google, Printful, Resend,
        and Singular) and advertising platforms (including Meta)
        that may store and process information on servers located outside your
        province, state, or country, including in the United States. Formio Labs
        is based in Canada. By using the App, you
        understand that your information may be transferred to and processed in
        those locations.
      </p>

      <h2 className={heading}>Security</h2>
      <p className={para}>
        We use industry-standard safeguards, including encryption in transit
        (HTTPS/TLS) and access-controlled storage, to protect your information. No
        method of transmission or storage is completely secure, however, and we
        cannot guarantee absolute security.
      </p>

      <h2 className={heading}>Changes to This Policy</h2>
      <p className={para}>
        We may update this policy from time to time. When we do, we will revise
        the &ldquo;Last updated&rdquo; date at the top of this page. Material
        changes will be reflected here.
      </p>

      <h2 className={heading}>Contact Us</h2>
      <p className={para}>
        Formio Labs Inc.
        <br />
        Email:{" "}
        <a className={link} href="mailto:charlie@formiolabs.com">
          charlie@formiolabs.com
        </a>
      </p>
    </>
  );
}
