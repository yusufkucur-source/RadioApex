import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Radio Apex",
  description: "How Radio Apex handles information in its Android app and website.",
  alternates: { canonical: "https://radioapex.com.tr/privacy" }
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>This policy explains how Radio Apex handles information when you use the Radio Apex mobile app, including the Android app (com.radioapex.app), or visit radioapex.com.tr. Radio Apex is responsible for the information handled through these services. For privacy questions, contact <a href="mailto:hi@radioapex.com.tr">hi@radioapex.com.tr</a>.</p>
      <section>
        <h2>Listening and station content</h2>
        <p>You can listen without creating an account. The app and website connect to our streaming service at radio.cast.click and request station content, artwork, schedules and recently played tracks, including content delivered through Google Firebase services. The servers handling these requests receive your IP address and technical request information, such as request time and device or browser details, to deliver and maintain the service.</p>
      </section>
      <section>
        <h2>Analytics</h2>
        <p>The Android app uses Google Analytics for Firebase to understand app usage, including screen views and playback start and stop events. The analytics service can process app installation and device identifiers (including the Android advertising identifier where available), device and operating system information, app version, usage events and approximate location derived from network information. Our website uses Google Analytics, which can process browser and device information, page interactions and cookie identifiers. We use analytics to understand our audience and improve the service.</p>
        <p>Google processes information under its <a href="https://policies.google.com/privacy">Privacy Policy</a>. You can manage website cookies through your browser settings. Device permission settings control notifications separately from analytics.</p>
      </section>
      <section>
        <h2>Notifications and reminders</h2>
        <p>If you grant notification permission, the app obtains an Expo push token and sends it with your device platform to our notification registration service. Tokens, platform information and a registry update time are stored in Google Cloud Firestore. Radio Apex uses these tokens with Expo Push Service and, on Android, Firebase Cloud Messaging to deliver station announcements. Programme reminders you choose are scheduled locally on your device.</p>
        <p>You can turn notifications off in Android settings and cancel programme reminders in the app. Disabling permission stops notifications from appearing; it does not automatically delete a previously registered token from our database. Contact us for a deletion request.</p>
      </section>
      <section>
        <h2>Saved tracks and sharing</h2>
        <p>Tracks you save are stored locally on your device. Story images are generated as temporary files when you choose to share them. When you share a link, track or image, you choose the receiving app through your device. That service handles the shared content under its own privacy policy. The app does not need access to your microphone, contacts or precise location to provide radio playback.</p>
      </section>
      <section>
        <h2>Contacting Radio Apex</h2>
        <p>If you contact us by email, we receive the email address, message and any information you choose to include. The website contact form sends your name, email address and message through Formspree so we can receive and respond to your enquiry. Formspree may also process technical request information to deliver the form and prevent abuse. See <a href="https://formspree.io/legal/privacy-policy/">Formspree’s Privacy Policy</a>. Links to social services open those services under their own privacy policies.</p>
      </section>
      <section>
        <h2>Service providers and disclosure</h2>
        <p>Information is processed by the providers needed for hosting, streaming, Firebase content and storage, analytics, notification delivery, contact forms and email. These include Google, Expo and Formspree. Providers may process information outside your country. Information may also be disclosed where required by applicable law or to protect the security of the service.</p>
      </section>
      <section>
        <h2>Security, retention and deletion</h2>
        <p>The app sends network requests over HTTPS. We retain information for the purposes described above: responding to enquiries and related follow-up, operating notification delivery, understanding usage and maintaining service security, subject to applicable legal requirements. Provider-held analytics and technical records are subject to the relevant service settings and provider retention policies. Push registration tokens are stored until removed; turning notifications off or uninstalling does not itself remove the server record.</p>
        <p>You can remove saved tracks in the app and clear local app data through Android settings or by uninstalling. To request access, correction or deletion of information held by Radio Apex, email <a href="mailto:hi@radioapex.com.tr">hi@radioapex.com.tr</a>. Include enough context to help us locate your information; we may need to verify the request. Listening does not create a Radio Apex user account.</p>
      </section>
      <section>
        <h2>Changes and contact</h2>
        <p>Updates to this policy will be published on this page. For questions about this policy or your information, contact Radio Apex at <a href="mailto:hi@radioapex.com.tr">hi@radioapex.com.tr</a>.</p>
      </section>
    </LegalPage>
  );
}
