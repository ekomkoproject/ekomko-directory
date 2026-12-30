import type { ReactNode } from "react";
import type { Locale } from "@/lib/types";
import { CompanyDetails, ContactEmail, InternalLink, infoLink, infoList, infoParagraph, type InfoSection } from "@/components/InfoPage";

export type InfoPageKey = "about" | "privacy" | "terms";

export interface InfoPageContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: ReactNode;
  sections: InfoSection[];
}

const CONTACT_EMAIL = "ekomko.project@gmail.com";

function about(locale: Locale): InfoPageContent {
  const submit = locale === "bg" ? "/bg/submit" : "/submit";
  if (locale === "bg") {
    return {
      metaTitle: "За нас — Ekomko",
      metaDescription:
        "Ekomko е подбрана двуезична директория за устойчив софтуер, енергийна ефективност, ESG отчетност, въглеродно отчитане и еко-оптимизация — SaaS и AI инструменти за бизнеса и потребителите.",
      eyebrow: "За Ekomko",
      title: "За нас",
      intro: (
        <p>
          Ekomko (ekomko.com) е подбрана двуезична директория — на английски и български — за дигитални инструменти,
          софтуер като услуга (SaaS) и AI приложения в сферата на устойчивото развитие.
        </p>
      ),
      sections: [
        {
          title: "Нашата мисия",
          content: (
            <p className={infoParagraph}>
              Мисията ни е да улесним бизнеса и хората да откриват надеждни софтуерни и AI решения, които помагат да се
              измерва, отчита и намалява въздействието върху околната среда. Събираме на едно място инструменти за
              устойчиво развитие, енергийна ефективност, ESG отчетност, въглеродно отчитане и еко-оптимизация, с ясна и
              сравнима информация за всеки от тях.
            </p>
          ),
        },
        {
          title: "Какво ще намерите в директорията",
          content: (
            <ul className={infoList}>
              <li>Софтуер за въглеродно отчитане и управление на емисиите по Обхват 1, 2 и 3.</li>
              <li>Платформи за ESG отчетност и оповестяване на устойчивостта.</li>
              <li>Решения за енергиен мениджмънт и енергийна ефективност.</li>
              <li>Инструменти за зелен облак, устойчиви ИТ и еко-оптимизация.</li>
              <li>AI приложения, които подпомагат анализа и вземането на решения в тези области.</li>
            </ul>
          ),
        },
        {
          title: "Как подбираме инструментите",
          content: (
            <p className={infoParagraph}>
              Всеки инструмент се преглежда преди да бъде добавен. За всеки запис посочваме категория, аудитория (B2B,
              потребители или и двете), ценови модел и дали използва AI, с описания на английски и български. Директорията
              е насочена към потребители в Европа и България, както и към международни екипи. Редовно добавяме нови
              инструменти.
            </p>
          ),
        },
        {
          title: "Добавете своя инструмент",
          content: (
            <p className={infoParagraph}>
              Ако разработвате дигитален инструмент или AI приложение в сферата на устойчивото развитие, можете да го предложите чрез
              страницата <InternalLink href={submit}>Добави инструмент</InternalLink>. Предлагаме безплатно стандартно
              представяне и платено приоритетно представяне (Featured).
            </p>
          ),
        },
        {
          title: "Контакт",
          content: (
            <p className={infoParagraph}>
              За въпроси, предложения или корекции по записите в директорията ни пишете на <ContactEmail />.
            </p>
          ),
        },
      ],
    };
  }
  return {
    metaTitle: "About Us — Ekomko",
    metaDescription:
      "Ekomko is a curated bilingual directory of sustainable software, energy efficiency, ESG reporting, carbon accounting and eco-optimization SaaS and AI tools for businesses and consumers.",
    eyebrow: "About Ekomko",
    title: "About us",
    intro: (
      <p>
        Ekomko (ekomko.com) is a curated bilingual directory — in English and Bulgarian — of digital tools, software as a
        service (SaaS) and AI applications for sustainability.
      </p>
    ),
    sections: [
      {
        title: "Our mission",
        content: (
          <p className={infoParagraph}>
            Our mission is to make it easier for businesses and individuals to discover reliable software and AI
            solutions that help measure, report and reduce environmental impact. We bring together tools for
            sustainability, energy efficiency, ESG reporting, carbon accounting and eco-optimization, with clear and
            comparable information about each one.
          </p>
        ),
      },
      {
        title: "What you will find in the directory",
        content: (
          <ul className={infoList}>
            <li>Carbon accounting software and tools for managing Scope 1, 2 and 3 emissions.</li>
            <li>Platforms for ESG reporting and sustainability disclosure.</li>
            <li>Energy management and energy efficiency solutions.</li>
            <li>Tools for green cloud, sustainable IT and eco-optimization.</li>
            <li>AI applications that support analysis and decision-making in these areas.</li>
          </ul>
        ),
      },
      {
        title: "How we select tools",
        content: (
          <p className={infoParagraph}>
            Every tool is reviewed before it is added. For each listing we state the category, audience (B2B, consumer or
            both), pricing model and whether it uses AI, with descriptions in English and Bulgarian. The directory is
            aimed at users in Europe and Bulgaria as well as international teams. New tools are added regularly.
          </p>
        ),
      },
      {
        title: "List your software",
        content: (
          <p className={infoParagraph}>
            If you build software or an AI application for sustainability, you can suggest it through the{" "}
            <InternalLink href={submit}>Submit Tool</InternalLink> page. We offer a free Standard Listing and a paid
            priority Featured Listing.
          </p>
        ),
      },
      {
        title: "Contact",
        content: (
          <p className={infoParagraph}>
            For questions, suggestions or corrections to directory listings, write to us at <ContactEmail />.
          </p>
        ),
      },
    ],
  };
}

function privacy(locale: Locale): InfoPageContent {
  if (locale === "bg") {
    return {
      metaTitle: "Политика за поверителност — Ekomko",
      metaDescription:
        "Как Ekomko обработва данните от формата за добавяне на инструмент чрез Web3Forms и анонимната статистика на посещенията чрез Vercel Web Analytics, и какви са Вашите права.",
      eyebrow: "Правна информация",
      title: "Политика за поверителност",
      intro: (
        <p>
          Тази политика обяснява какви лични данни обработва ekomko.com, за какви цели и какви права имате съгласно
          Общия регламент относно защитата на данните (GDPR).
        </p>
      ),
      sections: [
        {
          title: "Администратор на данните",
          content: (
            <>
              <p className={infoParagraph}>
                Собственик и оператор на уебсайта ekomko.com и администратор на личните данни е Биоевибул ЕООД. За всички
                въпроси относно личните данни можете да се свържете с нас на <ContactEmail />.
              </p>
              <CompanyDetails locale="bg" heading="Данни за администратора" />
            </>
          ),
        },
        {
          title: "Форма за добавяне на инструмент",
          content: (
            <>
              <p className={infoParagraph}>
                Когато изпратите заявка чрез страницата <InternalLink href="/bg/submit">Добави инструмент</InternalLink>,
                събираме данните, които въвеждате: име на инструмента, официален уебсайт, кратко описание, категория,
                аудитория, ценови модел, избран план и имейл за контакт, както и езика на страницата.
              </p>
              <p className={infoParagraph}>
                Заявките се предават и доставят до нас чрез услугата{" "}
                <a href="https://web3forms.com" target="_blank" rel="noopener noreferrer" className={infoLink}>
                  Web3Forms
                </a>
                , която действа като обработващ данните от наше име. Използваме тези данни единствено, за да прегледаме
                заявката и да се свържем с подателя — включително за да изпратим линк за плащане, ако е избран планът
                Featured Listing. Не използваме имейла за бюлетини или реклама и не продаваме данните.
              </p>
              <p className={infoParagraph}>
                Правно основание: предприемане на стъпки по Ваше искане преди сключване на договор и нашият легитимен
                интерес да обработваме и отговаряме на заявки. Съхраняваме данните от заявките само докато са необходими
                за прегледа и последващата комуникация, след което ги изтриваме, освен ако законът не изисква по-дълго
                съхранение.
              </p>
            </>
          ),
        },
        {
          title: "Статистика на посещенията",
          content: (
            <p className={infoParagraph}>
              Използваме Vercel Web Analytics, за да разберем как се използва сайтът — например кои страници се
              посещават. Статистиката е анонимна и обобщена: не използва бисквитки, не съхранява информация на Вашето
              устройство и не Ви идентифицира лично. Правно основание е нашият легитимен интерес да подобряваме сайта.
            </p>
          ),
        },
        {
          title: "Бисквитки",
          content: (
            <p className={infoParagraph}>
              ekomko.com не използва бисквитки за проследяване или реклама. Поради това сайтът не показва банер за
              съгласие за бисквитки.
            </p>
          ),
        },
        {
          title: "Предаване на данни",
          content: (
            <p className={infoParagraph}>
              Web3Forms и Vercel могат да обработват данни извън Европейското икономическо пространство. В такива случаи
              предаването се извършва при подходящи гаранции съгласно GDPR, например стандартни договорни клаузи на
              Европейската комисия.
            </p>
          ),
        },
        {
          title: "Вашите права",
          content: (
            <>
              <p className={infoParagraph}>Съгласно GDPR имате право:</p>
              <ul className={infoList}>
                <li>на достъп до личните си данни и на копие от тях;</li>
                <li>на коригиране на неточни или непълни данни;</li>
                <li>на изтриване на данните („право да бъдеш забравен“);</li>
                <li>на ограничаване на обработването;</li>
                <li>на възражение срещу обработване, основано на легитимен интерес;</li>
                <li>на преносимост на данните.</li>
              </ul>
              <p className={infoParagraph}>
                За да упражните правата си, пишете ни на <ContactEmail />. Имате право и да подадете жалба до Комисията
                за защита на личните данни (КЗЛД,{" "}
                <a href="https://www.cpdp.bg" target="_blank" rel="noopener noreferrer" className={infoLink}>
                  www.cpdp.bg
                </a>
                ) или до надзорния орган в държавата си по пребиваване.
              </p>
            </>
          ),
        },
        {
          title: "Промени в политиката",
          content: (
            <p className={infoParagraph}>
              Можем да актуализираме тази политика при промени в сайта или в приложимото законодателство. Актуалната
              версия винаги е публикувана на тази страница.
            </p>
          ),
        },
      ],
    };
  }
  return {
    metaTitle: "Privacy Policy — Ekomko",
    metaDescription:
      "How Ekomko handles data from the tool submission form via Web3Forms and anonymous traffic statistics via Vercel Web Analytics, and what your rights are.",
    eyebrow: "Legal",
    title: "Privacy Policy",
    intro: (
      <p>
        This policy explains what personal data ekomko.com processes, for what purposes, and what rights you have under
        the General Data Protection Regulation (GDPR).
      </p>
    ),
    sections: [
      {
        title: "Data controller",
        content: (
          <>
            <p className={infoParagraph}>
              The owner and operator of the website ekomko.com and the controller of personal data is Bioevibul EOOD.
              For any questions about personal data, contact us at <ContactEmail />.
            </p>
            <CompanyDetails locale="en" heading="Controller details" />
          </>
        ),
      },
      {
        title: "Tool submission form",
        content: (
          <>
            <p className={infoParagraph}>
              When you send a submission through the <InternalLink href="/submit">Submit Tool</InternalLink> page, we
              collect the details you enter: software name, official website, short description, category, audience,
              pricing model, selected plan and contact email, together with the language of the page.
            </p>
            <p className={infoParagraph}>
              Submissions are transmitted and delivered to us through{" "}
              <a href="https://web3forms.com" target="_blank" rel="noopener noreferrer" className={infoLink}>
                Web3Forms
              </a>
              , which acts as a processor on our behalf. We use this data solely to review the submission and to contact
              the submitter — including to send a payment link if the Featured Listing plan was selected. We do not use
              the email address for newsletters or advertising, and we do not sell the data.
            </p>
            <p className={infoParagraph}>
              Legal basis: taking steps at your request prior to entering into a contract, and our legitimate interest in
              handling and responding to submissions. We keep submission data only for as long as it is needed for the
              review and any follow-up communication, and then delete it, unless the law requires longer retention.
            </p>
          </>
        ),
      },
      {
        title: "Traffic analytics",
        content: (
          <p className={infoParagraph}>
            We use Vercel Web Analytics to understand how the site is used — for example, which pages are visited. The
            statistics are anonymous and aggregated: they do not use cookies, do not store information on your device and
            do not identify you personally. The legal basis is our legitimate interest in improving the site.
          </p>
        ),
      },
      {
        title: "Cookies",
        content: (
          <p className={infoParagraph}>
            ekomko.com does not use tracking or advertising cookies. For this reason, the site does not display a cookie
            consent banner.
          </p>
        ),
      },
      {
        title: "Data transfers",
        content: (
          <p className={infoParagraph}>
            Web3Forms and Vercel may process data outside the European Economic Area. In such cases, the transfer is
            carried out with appropriate safeguards under the GDPR, such as the European Commission&apos;s Standard
            Contractual Clauses.
          </p>
        ),
      },
      {
        title: "Your rights",
        content: (
          <>
            <p className={infoParagraph}>Under the GDPR, you have the right to:</p>
            <ul className={infoList}>
              <li>access your personal data and receive a copy of it;</li>
              <li>have inaccurate or incomplete data corrected;</li>
              <li>have your data erased (the “right to be forgotten”);</li>
              <li>restrict processing;</li>
              <li>object to processing based on legitimate interest;</li>
              <li>data portability.</li>
            </ul>
            <p className={infoParagraph}>
              To exercise your rights, write to us at <ContactEmail />. You also have the right to lodge a complaint with
              the Bulgarian Commission for Personal Data Protection (
              <a href="https://www.cpdp.bg" target="_blank" rel="noopener noreferrer" className={infoLink}>
                www.cpdp.bg
              </a>
              ) or with the supervisory authority in your country of residence.
            </p>
          </>
        ),
      },
      {
        title: "Changes to this policy",
        content: (
          <p className={infoParagraph}>
            We may update this policy if the site or applicable law changes. The current version is always published on
            this page.
          </p>
        ),
      },
    ],
  };
}

function terms(locale: Locale): InfoPageContent {
  if (locale === "bg") {
    return {
      metaTitle: "Общи условия и оповестяване на партньорски линкове — Ekomko",
      metaDescription:
        "Условия за ползване на директорията Ekomko, условия за представяне на инструменти и прозрачно оповестяване на партньорските (affiliate) линкове.",
      eyebrow: "Правна информация",
      title: "Общи условия и оповестяване на партньорски линкове",
      intro: (
        <p>
          Тези условия уреждат ползването на ekomko.com. С използването на сайта приемате условията по-долу.
        </p>
      ),
      sections: [
        {
          id: "owner",
          title: "Собственик и оператор",
          content: (
            <>
              <p className={infoParagraph}>
                Уебсайтът ekomko.com (директорията Ekomko) е собственост на и се управлява от Биоевибул ЕООД.
              </p>
              <CompanyDetails locale="bg" />
            </>
          ),
        },
        {
          title: "Информационен каталог",
          content: (
            <p className={infoParagraph}>
              Ekomko е информационна директория на софтуер, SaaS и AI приложения в сферата на устойчивото развитие,
              енергийната ефективност, ESG отчетността, въглеродното отчитане и еко-оптимизацията. Информацията се
              предоставя „такава, каквато е“, само с информационна цел, и не представлява професионален, правен,
              финансов или инвестиционен съвет.
            </p>
          ),
        },
        {
          title: "Сайтове и цени на трети страни",
          content: (
            <p className={infoParagraph}>
              Линковете към инструментите водят към уебсайтове на трети страни, които не контролираме. Не носим
              отговорност за тяхното съдържание, наличност, условия или политики за поверителност. Описанията, функциите
              и ценовите модели в директорията могат да се променят от доставчиците без предизвестие; винаги проверявайте
              актуалната информация на официалния сайт на съответния инструмент.
            </p>
          ),
        },
        {
          title: "Редакционен преглед",
          content: (
            <p className={infoParagraph}>
              Всеки инструмент се преглежда редакционно, преди да бъде включен. Запазваме си правото да откажем,
              редактираме или премахнем запис, например ако инструментът не отговаря на тематиката на директорията, вече
              не е активен или информацията за него е неточна. Включването в директорията не е препоръка или гаранция за
              качеството на даден продукт.
            </p>
          ),
        },
        {
          title: "Представяне на инструменти",
          content: (
            <>
              <p className={infoParagraph}>
                Компаниите могат да предложат своя инструмент чрез страницата{" "}
                <InternalLink href="/bg/submit">Добави инструмент</InternalLink>:
              </p>
              <ul className={infoList}>
                <li>
                  <strong>Standard Listing (безплатно):</strong> стандартен преглед и добавяне в каталога в рамките на 14
                  дни, ако заявката бъде одобрена.
                </li>
                <li>
                  <strong>Featured Listing (€49 еднократно):</strong> публикуване до 24 часа след плащането, значка
                  „Препоръчан“, закрепване най-отгоре в каталога и директен DoFollow линк. Линкът за плащане се изпраща на
                  посочения имейл до 24 часа след заявката.
                </li>
              </ul>
              <p className={infoParagraph}>
                Платеното представяне осигурява по-бърза обработка и по-видимо позициониране, но не гарантира включване:
                всяка заявка подлежи на редакционен преглед. За въпроси относно заявки пишете на <ContactEmail />.
              </p>
            </>
          ),
        },
        {
          id: "affiliate-disclosure",
          title: "Оповестяване на партньорски линкове",
          content: (
            <>
              <p className={infoParagraph}>
                Някои изходящи линкове в ekomko.com може да бъдат партньорски (affiliate) линкове. Ако посетите сайт на
                инструмент чрез такъв линк и след това се регистрирате или закупите услуга, Ekomko може да получи
                комисиона от доставчика. Това не оскъпява услугата за Вас.
              </p>
              <p className={infoParagraph}>
                Партньорските линкове не влияят на редакционната ни независимост: подборът и описанието на инструментите
                се основават на тяхната релевантност и качество, а не на наличието на партньорска програма. Партньорските
                линкове са обозначени с атрибута <code>rel=&quot;sponsored&quot;</code>.
              </p>
            </>
          ),
        },
        {
          title: "Интелектуална собственост",
          content: (
            <p className={infoParagraph}>
              Имената, логата и търговските марки на изброените инструменти принадлежат на съответните им собственици.
              Съдържанието на ekomko.com не може да бъде копирано или препубликувано без наше съгласие.
            </p>
          ),
        },
        {
          title: "Промени в условията",
          content: (
            <p className={infoParagraph}>
              Можем да актуализираме тези условия. Актуалната версия винаги е публикувана на тази страница. За въпроси
              относно условията се свържете с нас на <ContactEmail />.
            </p>
          ),
        },
      ],
    };
  }
  return {
    metaTitle: "Terms & Affiliate Disclosure — Ekomko",
    metaDescription:
      "Terms of use for the Ekomko directory, terms for tool submissions, and a transparent disclosure of affiliate (partner) links.",
    eyebrow: "Legal",
    title: "Terms & Affiliate Disclosure",
    intro: <p>These terms govern the use of ekomko.com. By using the site, you accept the terms below.</p>,
    sections: [
      {
        id: "owner",
        title: "Owner and operator",
        content: (
          <>
            <p className={infoParagraph}>
              The website ekomko.com (the Ekomko directory) is owned and operated by Bioevibul EOOD.
            </p>
            <CompanyDetails locale="en" />
          </>
        ),
      },
      {
        title: "Informational catalog",
        content: (
          <p className={infoParagraph}>
            Ekomko is an informational directory of software, SaaS and AI applications for sustainability, energy
            efficiency, ESG reporting, carbon accounting and eco-optimization. The information is provided “as is”, for
            informational purposes only, and does not constitute professional, legal, financial or investment advice.
          </p>
        ),
      },
      {
        title: "Third-party websites and pricing",
        content: (
          <p className={infoParagraph}>
            Links to tools lead to third-party websites that we do not control. We are not responsible for their content,
            availability, terms or privacy practices. Descriptions, features and pricing models listed in the directory
            may be changed by the providers without notice; always check the current information on the official website
            of the tool.
          </p>
        ),
      },
      {
        title: "Editorial review",
        content: (
          <p className={infoParagraph}>
            Every tool is reviewed editorially before it is listed. We reserve the right to decline, edit or remove a
            listing, for example if the tool does not fit the scope of the directory, is no longer active, or the
            information about it is inaccurate. Inclusion in the directory is not an endorsement or a guarantee of a
            product&apos;s quality.
          </p>
        ),
      },
      {
        title: "Tool submissions",
        content: (
          <>
            <p className={infoParagraph}>
              Companies can suggest their software through the <InternalLink href="/submit">Submit Tool</InternalLink>{" "}
              page:
            </p>
            <ul className={infoList}>
              <li>
                <strong>Standard Listing (free):</strong> standard review and listing in the catalog within 14 days, if
                the submission is approved.
              </li>
              <li>
                <strong>Featured Listing (€49 one-time):</strong> publication within 24 hours after payment, a
                “Featured” badge, pinning at the top of the catalog and a direct DoFollow link. The payment link is sent
                to the provided email within 24 hours of the submission.
              </li>
            </ul>
            <p className={infoParagraph}>
              A paid listing provides faster processing and more prominent placement, but does not guarantee inclusion:
              every submission is subject to editorial review. For questions about submissions, write to{" "}
              <ContactEmail />.
            </p>
          </>
        ),
      },
      {
        id: "affiliate-disclosure",
        title: "Affiliate Disclosure",
        content: (
          <>
            <p className={infoParagraph}>
              Some outbound links on ekomko.com may be affiliate (partner) links. If you visit a tool&apos;s website
              through such a link and then sign up or purchase a service, Ekomko may earn a commission from the
              provider. This comes at no extra cost to you.
            </p>
            <p className={infoParagraph}>
              Affiliate links do not affect our editorial independence: tools are selected and described based on their
              relevance and quality, not on whether an affiliate program is available. Affiliate links are marked with
              the <code>rel=&quot;sponsored&quot;</code> attribute.
            </p>
          </>
        ),
      },
      {
        title: "Intellectual property",
        content: (
          <p className={infoParagraph}>
            The names, logos and trademarks of the listed tools belong to their respective owners. The content of
            ekomko.com may not be copied or republished without our consent.
          </p>
        ),
      },
      {
        title: "Changes to these terms",
        content: (
          <p className={infoParagraph}>
            We may update these terms. The current version is always published on this page. For questions about these
            terms, contact us at <ContactEmail />.
          </p>
        ),
      },
    ],
  };
}

export function getInfoPageContent(page: InfoPageKey, locale: Locale): InfoPageContent {
  switch (page) {
    case "about":
      return about(locale);
    case "privacy":
      return privacy(locale);
    case "terms":
      return terms(locale);
  }
}

export { CONTACT_EMAIL };
