"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Heart,
  Cat,
  Dog,
  Flower2,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";

const messagesNon = [
  "Non ? T’es vraiment sûre ? 🥺",
  "Réfléchis encore… les chats ont voté oui. 🐱",
  "Et les chiens aussi, d’ailleurs. 🐶",
  "Même les tulipes commencent à juger. 🌷",
  "Un chicken burger n’aurait jamais dit non. 🍔",
  "Le bouton Oui prend un peu trop confiance là…",
  "Dernière chance avant qu’il devienne iconique. 💜",
];

const sousTitres = [
  "Question très importante.",
  "Question très, très importante.",
  "On entre dans une zone critique.",
  "Le destin observe ta réponse.",
  "Aucun chat n’a été blessé dans cette question.",
  "Mais ils seraient clairement plus heureux avec un oui.",
  "Je dis ça, je dis rien…",
];

function DecorationsFlottantes({ reduced }) {
  const items = [
    { Icon: Cat, left: "7%", top: "14%", delay: 0 },
    { Icon: Dog, left: "86%", top: "16%", delay: 0.4 },
    { Icon: Flower2, left: "10%", top: "80%", delay: 0.8 },
    { Icon: UtensilsCrossed, left: "84%", top: "78%", delay: 1.2 },
    { Icon: Heart, left: "50%", top: "9%", delay: 1.6 },
    { Icon: Sparkles, left: "52%", top: "87%", delay: 2 },
  ];

  return (
    <div className="floating-layer">
      {items.map(({ Icon, left, top, delay }, i) => (
        <motion.div
          key={i}
          className="floating-item"
          style={{ left, top }}
          initial={{ opacity: 0.25, y: 0, rotate: 0 }}
          animate={
            reduced
              ? { opacity: 0.45 }
              : {
                  opacity: [0.25, 0.8, 0.5, 0.8, 0.25],
                  y: [0, -10, 0, 10, 0],
                  rotate: [0, 6, 0, -6, 0],
                }
          }
          transition={{
            duration: 6,
            repeat: reduced ? 0 : Infinity,
            delay,
            ease: "easeInOut",
          }}
        >
          <Icon className="floating-icon" />
        </motion.div>
      ))}
    </div>
  );
}

function PluieDeCoeurs({ reduced }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: `${4 + ((i * 89) % 92)}%`,
        delay: (i % 6) * 0.18,
        duration: 3 + (i % 5) * 0.35,
        size: 14 + (i % 4) * 8,
      })),
    []
  );

  return (
    <div className="hearts-layer">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="heart-drop"
          style={{ left: heart.left }}
          initial={{ y: -20, opacity: 0, scale: 0.6 }}
          animate={
            reduced
              ? { opacity: 0 }
              : {
                  y: "115vh",
                  opacity: [0, 1, 1, 0],
                  scale: [0.6, 1, 1, 0.8],
                }
          }
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: reduced ? 0 : Infinity,
            ease: "easeInOut",
          }}
        >
          <Heart
            fill="currentColor"
            className="heart-icon"
            style={{ width: heart.size, height: heart.size }}
          />
        </motion.div>
      ))}
    </div>
  );
}

export default function Page() {
  const reducedMotion = useReducedMotion();
  const [nbNon, setNbNon] = useState(0);
  const [aDitOui, setADitOui] = useState(false);

  const tailleOui = Math.min(1 + nbNon * 0.08, 1.42);
  const tailleTexteOui = Math.min(16 + nbNon * 1.4, 22);
  const paddingXOui = Math.min(24 + nbNon * 3, 38);
  const paddingYOui = Math.min(12 + nbNon * 1.4, 18);
  const tailleNon = Math.max(1 - nbNon * 0.03, 0.9);

  const messageActuel = messagesNon[Math.min(nbNon, messagesNon.length - 1)];
  const sousTitreActuel = sousTitres[Math.min(nbNon, sousTitres.length - 1)];

  return (
    <main className="page-shell">
      <DecorationsFlottantes reduced={!!reducedMotion} />
      <div className="page-glow" />

      <div className="page-center">
        <AnimatePresence mode="wait">
          {!aDitOui ? (
            <motion.div
              key="question"
              initial={{ opacity: 0, y: reducedMotion ? 0 : 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: reducedMotion ? 0 : -16, scale: 0.98 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="card-wrap"
            >
              <section className="glass-card">
                <div className="card-pad">
                  <motion.div
                    className="badge-circle"
                    animate={
                      reducedMotion
                        ? {}
                        : { scale: [1, 1.06, 1], rotate: [0, 4, -4, 0] }
                    }
                    transition={{ duration: 3.5, repeat: Infinity }}
                  >
                    <Heart className="badge-heart" fill="currentColor" />
                  </motion.div>

                  <div className="text-center">
                    <p className="eyebrow">Mission ultra importante</p>

                    <h1 className="hero-title">
                      Est-ce que ça te dirait
                      <span className="hero-gradient">
                        qu’on se voie ce week-end ?
                      </span>
                    </h1>

                    <p className="hero-subtitle">{sousTitreActuel}</p>
                  </div>

                  <div className="stats-grid">
                    <div className="stat-card">
                      <Cat className="stat-icon" />
                      <p>Chats approuvés</p>
                    </div>

                    <div className="stat-card">
                      <Dog className="stat-icon" />
                      <p>Chiens approuvés</p>
                    </div>

                    <div className="stat-card">
                      <Flower2 className="stat-icon" />
                      <p>Tulipes certifiées</p>
                    </div>

                    <div className="stat-card">
                      <UtensilsCrossed className="stat-icon" />
                      <p>Plan bouffe validé</p>
                    </div>
                  </div>

                  <motion.p
                    key={messageActuel}
                    initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="message-line"
                  >
                    {nbNon === 0
                      ? "Promis, c’est juste une invitation mignonne. 💜"
                      : messageActuel}
                  </motion.p>

                  <div className="actions-row">
                    <motion.div
                      animate={{ scale: reducedMotion ? 1 : tailleOui }}
                      transition={{
                        type: "spring",
                        stiffness: 220,
                        damping: 18,
                      }}
                      className="grow-wrap"
                    >
                      <button
                        onClick={() => setADitOui(true)}
                        className="button-yes"
                        style={{
                          fontSize: `${tailleTexteOui}px`,
                          paddingLeft: `${paddingXOui}px`,
                          paddingRight: `${paddingXOui}px`,
                          paddingTop: `${paddingYOui}px`,
                          paddingBottom: `${paddingYOui}px`,
                        }}
                      >
                        OUI 💜
                      </button>
                    </motion.div>

                    <motion.div
                      animate={{ scale: reducedMotion ? 1 : tailleNon }}
                      transition={{
                        type: "spring",
                        stiffness: 220,
                        damping: 18,
                      }}
                    >
                      <button
                        onClick={() => setNbNon((v) => v + 1)}
                        className="button-no"
                      >
                        non 🙈
                      </button>
                    </motion.div>
                  </div>

                  <div className="footnote">
                    Plus on clique sur non, plus le bouton oui prend confiance
                    en lui.
                  </div>
                </div>
              </section>
            </motion.div>
          ) : (
            <motion.div
              key="oui"
              initial={{ opacity: 0, scale: 0.96, y: reducedMotion ? 0 : 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="card-wrap"
            >
              <PluieDeCoeurs reduced={!!reducedMotion} />

              <section className="glass-card success-card">
                <div className="card-pad">
                  <motion.div
                    className="badge-circle success-badge"
                    animate={
                      reducedMotion
                        ? {}
                        : { scale: [1, 1.08, 1], rotate: [0, 5, -5, 0] }
                    }
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <Heart className="badge-heart large" fill="currentColor" />
                  </motion.div>

                  <div className="text-center">
                    <p className="eyebrow success-eyebrow">
                      Réponse validée avec succès
                    </p>

                    <h2 className="success-title">AAAAAH OUI !!!</h2>

                    <p className="hero-subtitle">
                      Week-end officiellement validé.
                      <span className="highlight-text">
                        {" "}
                        Mon cœur vient de faire un backflip.
                      </span>
                    </p>
                  </div>

                  <div className="info-grid">
                    <div className="info-panel">
                      <p className="panel-title">Programme validé :</p>
                      <p>
                        ambiance mignonne, chats, chiens, tulipes, et peut-être
                        un burger ou un truc cool pour fêter ça.
                      </p>
                    </div>

                    <div className="info-panel">
                      <p className="panel-title">Statut actuel :</p>
                      <p>
                        sourire bête, cœur content, et niveau de bonheur
                        dangereusement élevé.
                      </p>
                    </div>
                  </div>

                  <div className="chip-row">
                    <span className="chip">🐱 approuvé par les chats</span>
                    <span className="chip">🐶 approuvé par les chiens</span>
                    <span className="chip">🌷 approuvé par les tulipes</span>
                    <span className="chip">✨ week-end débloqué</span>
                  </div>

                  <div className="centered">
                    <button
                      onClick={() => {
                        setADitOui(false);
                        setNbNon(0);
                      }}
                      className="button-replay"
                    >
                      Rejouer la scène mignonne ✨
                    </button>
                  </div>
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
