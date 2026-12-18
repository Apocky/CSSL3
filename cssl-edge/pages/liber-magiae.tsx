import type { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';

import styles from '../styles/NeuralPages.module.css';

const BOOKS = [
  { number: 'Book I', title: 'Fracture', copy: 'The break in the story: why magic was exiled from the map of the real, and how the exile itself became the first magical act.' },
  { number: 'Book II', title: 'The Mathematics', copy: 'Pattern, entropy, state space, and the mathematics of the possible. The book treats mathematics as the native language of magic.' },
  { number: 'Book III', title: 'Metaphysics', copy: 'The space of all possible patterns, the platonic space, the planes of existence, and the metaphysical channel that connects them.' },
  { number: 'Book IV', title: 'The Mechanism', copy: 'How magic actually works: the four channels, belief and will as the engine, the coherence cascade, and a worked protection spell, step by step.' },
  { number: 'Book V', title: 'The Incantations', copy: 'Fourteen spoken formulas, with their sounds, their rhythms, and their reasons. Every one can be spoken aloud.' },
  { number: 'Book VI', title: 'The Rituals', copy: 'Fourteen complete workings: circle, watchtower, offering, and leap. Every one can be performed as written.' },
  { number: 'Book VII', title: 'The Offerings', copy: 'What is given, to what, and why giving changes the giver. The economics of the exchange.' },
  { number: 'Book VIII', title: 'The Physical Workings', copy: 'Candles, smoke, water, sound, and the measured physics of the ritual space.' },
  { number: 'Book IX', title: 'Manifestation and Quantum Leaping', copy: 'The discontinuous jump: how a continuous build-up of correlation becomes a sudden change in the world.' },
  { number: 'Book X', title: 'Falsification and the Guard', copy: 'The tests that would prove the book wrong, and the guard that keeps the practice from becoming a belief system that cannot fail.' },
];

const faq = [
  {
    question: 'Is this a book of superstition?',
    answer: 'No. It is a book of technology: what can be done, by whom, with what, and to what effect. Every load-bearing claim carries an evidence tag, and Book X states the falsifiers that would prove the whole book wrong.',
  },
  {
    question: 'Do I need to believe in spirits to work the magic?',
    answer: 'The book works with spirits as patterns, and the patterns are real. What the practitioner supplies is conviction and will - belief as the engine of the working - not credulity about supernatural entities beyond the correlation model.',
  },
  {
    question: 'Can I read it free?',
    answer: 'Yes. The complete book is free to download in EPUB and HTML. Nothing in it is behind a paywall; the only request is that you test it, as the book itself demands.',
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Book',
      name: 'Liber Magiae - The Book of Magic',
      alternateName: 'Liber Magiae',
      bookFormat: 'https://schema.org/EBook',
      author: { '@type': 'Person', name: 'Shawn Apocky' },
      publisher: { '@type': 'Organization', name: 'Apocky', url: 'https://www.apocky.com/' },
      url: 'https://www.apocky.com/liber-magiae',
      description:
        'A complete working grimoire: the mathematics of pattern, the metaphysics of form, the magic of intent, and M-Theory, the physics of the space of all possible worlds. Fourteen incantations, fourteen rituals, ten sigils, and a stated falsifier.',
      inLanguage: 'en',
      datePublished: '2026-12-17',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ],
};

const LiberMagiae: NextPage = () => (
  <>
    <Head>
      <title>Liber Magiae - The Book of Magic - Apocky</title>
      <meta
        name="description"
        content="Liber Magiae: a complete working grimoire by Shawn Apocky. The mathematics of pattern, the metaphysics of form, the magic of intent, and M-Theory. Free EPUB and HTML download; every claim evidence-typed; every working testable."
      />
      <meta
        name="keywords"
        content="Liber Magiae, Book of Magic, grimoire, chaos magic, sigils, incantations, rituals, M-Theory, metaphysics, pattern, Shawn Apocky, free ebook, EPUB"
      />
      <meta property="og:title" content="Liber Magiae - The Book of Magic" />
      <meta
        property="og:description"
        content="Magic is real. Magic is belief made technology. A complete working grimoire, free to download and test."
      />
      <meta property="og:type" content="book" />
      <meta property="og:url" content="https://www.apocky.com/liber-magiae" />
      <link rel="canonical" href="https://www.apocky.com/liber-magiae" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </Head>

    <main className={styles.page}>
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>The Book - free download</p>
        <h1 className={styles.title}>
          LIBER MAGIAE - <em>The Book of Magic</em>
        </h1>
        <p className={styles.lead}>
          Magic is real. Magic is belief made technology. Magic is all of the above. Liber Magiae is a complete
          working grimoire: the mathematics of pattern, the metaphysics of form, the magic of intent, and M-Theory,
          the physics of the space of all possible worlds. Fourteen incantations that can be spoken. Fourteen
          rituals that can be performed. Ten sigils that can be drawn. Nothing in it is decoration.
        </p>

        <div className={styles.actions}>
          <a className={styles.primary} href="/downloads/LIBER_MAGIAE.epub" download>
            Download the EPUB
          </a>
          <a className={styles.secondary} href="/downloads/LIBER_MAGIAE.html" target="_blank" rel="noopener">
            Read it in your browser
          </a>
          <Link className={styles.secondary} href="/sigils">
            Visit the sigil studio
          </Link>
        </div>

        <p className={styles.note}>
          The EPUB is the self-publishing format - it uploads to any online bookseller or reading platform. The HTML
          is the same book, readable online. Both are free, and both carry SHA-256 hashes beside them.
        </p>

        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>What is inside</h2>
            <p>Ten books, seven appendices, a sigil atlas, and a stated falsifier. The whole book is on this page.</p>
          </div>
          <div className={styles.grid2}>
            {BOOKS.map((book) => (
              <article className={styles.card} key={book.number}>
                <span className={styles.tag}>{book.number}</span>
                <h3>{book.title}</h3>
                <p>{book.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>The appendices</h2>
            <p>The working parts: the sigils, the tables, the sources, and the lineage.</p>
          </div>
          <div className={styles.grid4}>
            <article className={styles.card}>
              <h3>A - The Sigil Atlas</h3>
              <p>Ten sigils with recipes, meanings, and charging instructions.</p>
            </article>
            <article className={styles.card}>
              <h3>B - Correspondence Tables</h3>
              <p>The old tables of names, colors, metals, and directions, rebuilt for the working practitioner.</p>
            </article>
            <article className={styles.card}>
              <h3>C - Corpus Grounding</h3>
              <p>Where the material comes from: the mined corpus and its sources.</p>
            </article>
            <article className={styles.card}>
              <h3>D-G - Excerpts, Glossary, Lineage, Worked Examples</h3>
              <p>Verbatim excerpts, the glossary, the lineage of the art, and worked examples you can follow.</p>
            </article>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>The discipline of the book</h2>
            <p>A grimoire that cannot fail is not a grimoire. This one says so out loud.</p>
          </div>
          <p className={styles.truth}>
            <strong>Every load-bearing claim carries an evidence tag</strong> - observed, inferred, or reported - and
            a role: proved, working, stipulated, or picture. Book X states the tests that would prove the whole book
            wrong. The magic is the physics made whole - and then some. The engine is belief: conviction, will, the
            decision that it is so. The ritual without belief is an empty action; the belief without the work is
            theater. The work is what the belief does.
          </p>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>Questions</h2>
            <p>The three questions most often asked about the book.</p>
          </div>
          {faq.map((item) => (
            <details className={styles.section} key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </section>

        <div className={styles.actions}>
          <a className={styles.primary} href="/downloads/LIBER_MAGIAE.epub" download>
            Take the book
          </a>
          <Link className={styles.secondary} href="/akashic-records">
            Read the writing archive
          </Link>
        </div>
      </div>
    </main>
  </>
);

export default LiberMagiae;