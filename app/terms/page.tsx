import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use | Radio Apex",
  description: "Terms for using the Radio Apex mobile app and website.",
  alternates: { canonical: "https://radioapex.com.tr/terms" }
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use">
      <p>These terms apply to your use of the Radio Apex mobile app, including the Android app (com.radioapex.app), and radioapex.com.tr. Questions can be sent to <a href="mailto:hi@radioapex.com.tr">hi@radioapex.com.tr</a>.</p>
      <section>
        <h2>Using the service</h2>
        <p>Radio Apex offers online radio, programme information and related station content for personal listening. You are responsible for your internet connection and any mobile data charges. Use the service lawfully and do not interfere with its operation, attempt unauthorized access or use the contact channels for abuse or spam.</p>
      </section>
      <section>
        <h2>Content and sharing</h2>
        <p>Music, recordings, artwork, logos and other content remain the property of their respective rights holders. Access to the service does not grant permission to copy, rebroadcast, distribute or commercially exploit protected content. You may use the app’s sharing features to share station links and generated promotional images as intended, subject to applicable rights and the receiving service’s terms.</p>
      </section>
      <section>
        <h2>Availability and external services</h2>
        <p>Streaming and station information depend on network access and external providers. Broadcasts, schedules and features may change or be interrupted. Notifications and reminders depend on device settings and delivery services and may be delayed or unavailable. External links and sharing destinations are governed by those services’ terms and privacy policies.</p>
      </section>
      <section>
        <h2>Privacy</h2>
        <p>Our <a href="/privacy">Privacy Policy</a> explains how information is handled for streaming, analytics, notifications, saved tracks and contact requests.</p>
      </section>
      <section>
        <h2>Your rights and changes</h2>
        <p>Nothing in these terms limits rights or remedies that cannot be excluded under applicable law. Updates to these terms will be published on this page. You can stop using the service and uninstall the app at any time.</p>
      </section>
    </LegalPage>
  );
}
