import * as React from "react";
import Link from "next/link";
import styles from "../styles/Menu.module.css";
import { useRouter } from "next/router";

export default function Menu() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobile, setMobile] = React.useState(false);
  const [active, setActive] = React.useState("");
  const router = useRouter();

  React.useEffect(() => {
    if (router.pathname === "/") {
      setActive("banner");
    }

    if (router.pathname === "/quem-somos") {
      setActive("quem-somos");
    }

    if (router.pathname === "/contato") {
      setActive("contato");
    }
  }, [router.pathname]);

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", onScroll);

    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        threshold: 0.45,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener("scroll", onScroll);
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const closeMenu = () => setMobile(false);

  return (
    <>
      <header
        className={`${styles.header} ${scrolled ? styles.headerScrolled : ""}`}
      >
        <div className={styles.menuContainer}>
          <a href="/" onClick={closeMenu}>
            <img
              src="/static/images/logo-horizontal-branco.png"
              alt="Mov.Log"
              className={styles.logo}
            />
          </a>

          <nav
            className={`${styles.nav} ${mobile ? styles.navMobileOpen : ""}`}
          >
            <a
              href="/"
              onClick={closeMenu}
              className={active === "banner" ? styles.active : ""}
            >
              Início
            </a>
            <Link
              href="/quem-somos"
              onClick={closeMenu}
              className={active === "quem-somos" ? styles.active : ""}
            >
              Quem Somos
            </Link>

            <a
              href="/#operacoes"
              onClick={closeMenu}
              className={active === "operacoes" ? styles.active : ""}
            >
              Operações
            </a>

            <a
              href="/#diferenciais"
              onClick={closeMenu}
              className={active === "diferenciais" ? styles.active : ""}
            >
              Diferenciais
            </a>

            <a
              href="/#tecnologia"
              onClick={closeMenu}
              className={active === "tecnologia" ? styles.active : ""}
            >
              Tecnologia
            </a>

            <a
              href="/#contato"
              onClick={closeMenu}
              className={active === "contato" ? styles.active : ""}
            >
              Contato
            </a>

            <a
              href="https://wa.me/5554991429243"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mobileCTA}
            >
              Solicitar proposta
            </a>
          </nav>

          <a
            href="https://wa.me/5554991429243"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cta}
          >
            Solicitar proposta
          </a>

          <button
            className={`${styles.mobileButton} ${
              mobile ? styles.mobileOpen : ""
            }`}
            onClick={() => setMobile(!mobile)}
            aria-label="Abrir Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {mobile && (
        <div className={styles.overlay} onClick={() => setMobile(false)} />
      )}
    </>
  );
}
