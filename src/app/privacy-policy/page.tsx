"use client";

import { motion } from "framer-motion";
import Container from "@/components/common/Container";
import {
    Shield,
    Lock,
    Eye,
    Users,
    Mail,
    FileText,
    Smartphone,
    Info,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const EFFECTIVE_DATE = "June 17, 2026";
const LAST_UPDATED = "December 10, 2026";
const APP_NAME = "Blync";
const PACKAGE_NAME = "com.nishuldhakar.blync";
const DEVELOPER_NAME = "Nishul Dhakar";
const CONTACT_EMAIL = "nishul@gamifiedaptitude.com";
const WEBSITE = "https://www.gamifiedaptitude.com";

const sections = [
    {
        icon: <Info className="h-6 w-6" />,
        title: "1. About This Policy",
        content: [
            {
                subtitle: "Scope",
                text: `This Privacy Policy applies to the ${APP_NAME} Android app (package name: ${PACKAGE_NAME}) and to the ${APP_NAME} website at ${WEBSITE}, both operated by ${DEVELOPER_NAME}. It explains what information we collect, why, and the choices you have. By using ${APP_NAME} you acknowledge that you have read this policy.`,
            },
            {
                subtitle: "Nature of the Service",
                text: `${APP_NAME} is a cognitive-ability practice platform with games used in placement aptitude rounds. You can play without an account in some places, but saving scores, appearing on the leaderboard and using Pro features requires a ${APP_NAME} account that is shared between the app and the website.`,
            },
        ],
    },
    {
        icon: <Shield className="h-6 w-6" />,
        title: "2. Information We Collect",
        content: [
            {
                subtitle: "Account Information",
                text: `When you sign up with email and password or with Google, we collect your name, email address, profile picture URL (if you use Google) and a hashed password (email sign-up only). Your password is never stored in readable form.`,
            },
            {
                subtitle: "Game Activity",
                text: `We store the scores you earn, which game you played, when you played, your daily streak, and your daily free-play attempt counts. This is used to show your progress and the public leaderboard, which displays your name, profile picture and score.`,
            },
            {
                subtitle: "Subscription Information",
                text: `If you buy ${APP_NAME} Pro on the website, our payment provider Razorpay processes the payment. We receive and store only the subscription identifier, plan, status and dates. We never receive or store your card, UPI or bank details.`,
            },
            {
                subtitle: "Technical Data",
                text: `Our servers keep standard session records (such as IP address and browser or device user-agent) to keep you signed in and protect against abuse. The app does not collect your precise location, contacts, photos, microphone or advertising ID.`,
            },
            {
                subtitle: "Data Stored On Your Device",
                text: `The app stores your sign-in session in the device's secure storage, and your local score total and sound preferences in app storage.`,
            },
        ],
    },
    {
        icon: <Eye className="h-6 w-6" />,
        title: "3. How We Use Information",
        content: [
            {
                subtitle: "Purposes",
                text: `We use your information to create and secure your account, save your game results, run the leaderboard, provide Pro access, send a welcome email and important service messages, prevent abuse, and fix problems. We do not sell your personal information.`,
            },
        ],
    },
    {
        icon: <Users className="h-6 w-6" />,
        title: "4. Third-Party Services",
        content: [
            {
                subtitle: "Service Providers",
                text: `We rely on these providers to run ${APP_NAME}: Google (optional Google sign-in), Razorpay (website payments), Vercel (hosting and website analytics), our database host, and an email delivery service for account emails. They process data only to provide their service to us and under their own privacy policies.`,
            },
            {
                subtitle: "Advertising",
                text: `${APP_NAME} shows no advertisements and does not use advertising SDKs or track you for advertising.`,
            },
        ],
    },
    {
        icon: <Smartphone className="h-6 w-6" />,
        title: "5. Children's Privacy",
        content: [
            {
                subtitle: "Age",
                text: `${APP_NAME} is intended for students and job seekers aged 13 and over. We do not knowingly collect personal information from children under 13. If you believe a child has created an account, contact ${CONTACT_EMAIL} and we will delete it.`,
            },
        ],
    },
    {
        icon: <Lock className="h-6 w-6" />,
        title: "6. Data Security and Retention",
        content: [
            {
                subtitle: "Security",
                text: `Data is transmitted over HTTPS and stored with access controls. No system is perfectly secure, so please use a strong, unique password.`,
            },
            {
                subtitle: "Retention",
                text: `We keep your account data until you delete your account. When you delete it, your profile, sessions, linked sign-in accounts, scores, streaks and subscription records are permanently removed from our database. Payment records may be retained by Razorpay as required by law.`,
            },
        ],
    },
    {
        icon: <FileText className="h-6 w-6" />,
        title: "7. Your Rights and Account Deletion",
        content: [
            {
                subtitle: "Delete Your Account",
                text: `You can delete your account and data at any time: in the app, open Account and choose Delete account; or on the website, go to Dashboard, then Settings, and choose Delete account. Instructions are also at ${WEBSITE}/delete-account. If you cannot sign in, email ${CONTACT_EMAIL} from your registered address and we will delete the account.`,
            },
            {
                subtitle: "Access and Correction",
                text: `You can view and update your name and profile in the app and website. For a copy of your data, or for rights under laws such as the GDPR or CCPA, email ${CONTACT_EMAIL}. If you have an active Pro subscription, cancel it on the website before deleting your account.`,
            },
        ],
    },
    {
        icon: <Mail className="h-6 w-6" />,
        title: "8. Contact Information",
        content: [
            {
                subtitle: "How to Reach Us",
                text: `For questions or requests about this policy, email ${DEVELOPER_NAME} at ${CONTACT_EMAIL} or visit ${WEBSITE}. We aim to reply within 48 hours on business days.`,
            },
        ],
    },
    {
        icon: <Info className="h-6 w-6" />,
        title: "9. Changes to This Policy",
        content: [
            {
                subtitle: "Policy Updates",
                text: `We may update this policy from time to time. Changes are posted on this page with a new Last Updated date. This policy is effective as of ${EFFECTIVE_DATE} and was last updated on ${LAST_UPDATED}.`,
            },
        ],
    },
];

export default function PrivacyPolicyPage() {
    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-b from-primary/5 to-background">
                <Container>
                    <motion.div
                        className="max-w-4xl mx-auto text-center"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <motion.div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            <Shield className="h-5 w-5 text-primary" />
                            <span className="text-sm font-medium text-primary">
                                Your Privacy Matters
                            </span>
                        </motion.div>

                        <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                            Privacy Policy for Blync
                        </h1>

                        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                            This Privacy Policy describes how{" "}
                            <strong>{DEVELOPER_NAME}</strong> handles your
                            information in connection with the{" "}
                            <strong>{APP_NAME}</strong> Android application
                            (package name:{" "}
                            <code className="text-sm bg-muted px-1.5 py-0.5 rounded">
                                {PACKAGE_NAME}
                            </code>
                            ). It explains what we collect, why, and how
                            you can delete your account and data.
                        </p>

                        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-muted-foreground">
                            <p>
                                <span className="font-medium">
                                    Effective Date:
                                </span>{" "}
                                {EFFECTIVE_DATE}
                            </p>
                            <span className="hidden sm:block">·</span>
                            <p>
                                <span className="font-medium">
                                    Last Updated:
                                </span>{" "}
                                {LAST_UPDATED}
                            </p>
                            <span className="hidden sm:block">·</span>
                            <p>
                                <span className="font-medium">Developer:</span>{" "}
                                {DEVELOPER_NAME}
                            </p>
                        </div>
                    </motion.div>
                </Container>

                {/* Background decoration */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[120px] -z-10" />
            </section>

            {/* Summary Banner */}
            <section className="py-6">
                <Container className="max-w-5xl">
                    <motion.div
                        className="p-6 rounded-2xl bg-green-500/10 border border-green-500/20 flex gap-4 items-start"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <Shield className="h-6 w-6 text-green-500 mt-0.5 shrink-0" />
                        <div>
                            <p className="font-semibold text-green-600 dark:text-green-400 mb-1">
                                Simple Summary
                            </p>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                                We collect only what {APP_NAME} needs: your
                                account details and game scores. We do not
                                sell your data, show ads or use tracking for
                                advertising. You can delete your account and
                                all its data any time from the app or the
                                website.
                            </p>
                        </div>
                    </motion.div>
                </Container>
            </section>

            {/* Content Sections */}
            <section className="py-12 md:py-16">
                <Container className="max-w-5xl">
                    <div className="space-y-8">
                        {sections.map((section, sectionIndex) => (
                            <motion.div
                                key={sectionIndex}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ delay: sectionIndex * 0.05 }}
                            >
                                <Card className="border-border/40 bg-card/40 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-3 text-xl md:text-2xl">
                                            <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                                                {section.icon}
                                            </div>
                                            {section.title}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-6">
                                        {section.content.map(
                                            (item, itemIndex) => (
                                                <div
                                                    key={itemIndex}
                                                    className="space-y-2"
                                                >
                                                    <h3 className="text-base font-semibold text-foreground">
                                                        {item.subtitle}
                                                    </h3>
                                                    <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                                                        {item.text}
                                                    </p>
                                                </div>
                                            )
                                        )}
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>

                    {/* Contact CTA */}
                    <motion.div
                        className="mt-12 text-center p-8 rounded-2xl bg-gradient-to-r from-primary/10 to-purple-500/10 border border-primary/10"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <Mail className="h-8 w-8 text-primary mx-auto mb-3" />
                        <h3 className="text-2xl font-bold mb-3">
                            Questions About Your Privacy?
                        </h3>
                        <p className="text-muted-foreground mb-4 max-w-2xl mx-auto text-sm leading-relaxed">
                            If you have any questions about this Privacy Policy
                            or the <strong>{APP_NAME}</strong> app (
                            {PACKAGE_NAME}), please reach out to{" "}
                            {DEVELOPER_NAME}.
                        </p>
                        <a
                            href={`mailto:${CONTACT_EMAIL}`}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium text-sm"
                        >
                            <Mail className="h-4 w-4" />
                            {CONTACT_EMAIL}
                        </a>
                        <p className="mt-6 text-xs text-muted-foreground">
                            This policy applies to the Android application{" "}
                            <strong>{APP_NAME}</strong> ({PACKAGE_NAME}) by{" "}
                            {DEVELOPER_NAME}. Last updated {LAST_UPDATED}.
                        </p>
                    </motion.div>
                </Container>
            </section>
        </div>
    );
}
