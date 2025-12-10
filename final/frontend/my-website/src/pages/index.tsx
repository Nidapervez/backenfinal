import type { ReactNode } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import HomepageFeatures from "@site/src/components/HomepageFeatures";
import Heading from "@theme/Heading";
import { useAuth } from "../context/AuthContext";
import { useHistory } from "@docusaurus/router";

import styles from "./index.module.css";

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  const { user, openAuthModal } = useAuth();
  const history = useHistory();

  const handleStartReading = () => {
    if (user) {
      history.push("/docs/intro");
    } else {
      openAuthModal();
    }
  };

  return (
    <header className={clsx("hero", styles.heroBanner)}>
      <div className="container">
        <div className={styles.heroContent}>
          <div className={styles.heroImageContainer}>
            <div className={styles.heroImageWrapper}>
              <img
                src="img/pixel-robot.jpeg" // Updated with new image
                alt="Modern Physical AI Robot"
                className={styles.modernRobot3D}
              />
            </div>
          </div>
          <div className={styles.heroText}>
            <div className={styles.heroTextContainer}>
              <div className={styles.badge}>🤖 AI Robotics Course</div>
              <Heading as="h1" className="hero__title">
                {siteConfig.title}
              </Heading>
              <p className="hero__subtitle">{siteConfig.tagline}</p>
              <div className={styles.buttonGroup}>
                <button
                  className="button button--primary button--lg"
                  onClick={handleStartReading}
                  style={{ cursor: "pointer" }}
                >
                  {user ? "Start Learning" : "Get Started"}
                </button>
                <Link
                  className="button button--secondary button--outline button--lg"
                  to="/docs/intro"
                >
                  Explore Content
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="Description will go into a meta tag in <head />"
    >
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
