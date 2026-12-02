import { UserRole } from "@/prisma/enums";
import { JSX, ReactNode } from "react";
import type { Translations } from "./en";

const translations: Translations = {
  title: "Larp.fi",
  stagingTitle: "Larp.fi (STAGING)",

  Common: {
    actions: {
      returnToLarpPage: {
        title: "Palaa larpin sivulle",
      },
    },
  },
  HomePage: {
    tagline: "Suomalaisen larppaamisen joukkoistettu arkisto",
    title: "Kaikki suomalaiset larpit, menneet ja tulevat, yhdessä paikassa.",
    actions: {
      subscribeToCalendar: "Tilaa kalenteri",
    },
    sections: {
      thisWeek: {
        title: "Tällä viikolla",
        week: (week: number) => `vk ${week}`,
        fullCalendar: "Koko kalenteri",
      },
      ongoingSignup: {
        title: "Ilmoittautuminen auki",
      },
      upcomingWhenNoOngoingSignupPresent: "Tulevat larpit",
      upcomingWhenOngoingSignupPresent: "Muut tulevat larpit",
      recentChanges: {
        title: "Tuoreet muutokset",
      },
      otherEvents: {
        title: "Conit, festivaalit, miitit ym.",
        all: (count: number) => `Kaikki ${count} tulevaa tapahtumaa`,
      },
      addLarp: {
        title: "Järjestätkö larpin, jota täällä ei vielä ole?",
        description:
          "Lisää se itse parissa minuutissa. Ensimmäiset lisäyksesi tarkistetaan ennen julkaisua, myöhemmät jälkikäteen.",
      },
    },
  },
  LarpPage: {
    actions: {
      alias: "Sivun osoite",
      headerImage: "Otsikkokuva",
      edit: "Muokkaa tätä sivua",
      delete: "Pyydä poistamista",
      adminDelete: "Poista tämä sivu",
      manageSignupSettings: "Ilmoittautumisasetukset",
      editShort: "muokkaa",
      suggestChange: "Ehdota muutosta",
      claim: "Pelinjohtaja! Ota sivu hallintaan!",
      mergeDuplicate: "Yhdistä kaksoiskappale",
    },
    details: {
      when: "Milloin",
      where: "Missä",
      participants: "Osallistujat",
    },
    updated: (date: ReactNode) => <>Päivitetty {date}</>,
    signup: {
      pill: {
        open: "Ilmoittautuminen auki",
        opensSoon: "Ilmo avautuu pian",
      },
      title: "Ilmoittautuminen",
      closes: (date: ReactNode) => <>Sulkeutuu {date}</>,
      closed: (date: ReactNode) => <>Sulkeutui {date}</>,
      opens: (date: ReactNode) => <>Avautuu {date}</>,
      opened: (date: ReactNode) => <>Avautui {date}</>,
      daysLeft: (days: number) =>
        days === 0
          ? "Sulkeutuu tänään"
          : days === 1
            ? "1 päivä jäljellä"
            : `${days} päivää jäljellä`,
      elapsed: "Ilmoittautumisajasta kulunut",
      notAnnounced: "Ilmoittautumisen ajankohtaa ei ole vielä kerrottu.",
      cancelled: "Tämä larppi on peruttu.",
      signUpOnSite: "Ilmoittaudu larpin sivuilla",
      visitSite: "Larpin sivuille",
    },
    pendingEdits: (numPendingEdits: number) =>
      numPendingEdits === 1
        ? "Sinulla on muutosehdotus tähän larppiin odottamassa moderointia."
        : `Sinulla on ${numPendingEdits} muutosehdotusta tähän larppiin odottamassa moderointia.`,
    ownActions: {
      title: "Omat toiminnot",
      addToCalendar: "Lisää kalenteriin",
      playing: "Pelaan tässä larpissa",
      played: "Pelasin tässä larpissa",
      favourite: "Suosikki",
      signInFirst: "Kirjaudu sisään merkitäksesi",
    },
    gm: {
      claimedByYou: "Hallinnoit tätä sivua pelinjohtajana.",
      claimed: "Pelinjohtaja hallinnoi tätä sivua.",
    },
    relatedLarps: {
      empty: "Ei vielä liittyviä larppeja.",
      emptyHint:
        "Kirjautuneet käyttäjät voivat linkittää uusintoja, jatko-osia ja kampanjan pelejä.",
    },
    onThisPage: {
      title: "Tästä sivusta",
      crowdSourced: "Tiedot ovat joukkoistettuja ja voivat olla vanhentuneita.",
    },
  },
  NewLarpPage: {
    title: "Lisää larppi",
    eyebrow: "Osallistu",
    message: (
      <>
        Larppien lisäksi voit lisätä sivustolle myös esimerkiksi miittejä,
        työpajoja sekä larppausaiheisia festivaaleja ja coneja. Kuka tahansa voi
        lisätä tapahtuman – lisääjän ei tarvitse olla järjestäjä tai
        pelinjohtaja! Merkillä <span className="lf-accent">*</span> merkityt
        kentät ovat pakollisia; loput voi kuka tahansa täydentää myöhemmin.
      </>
    ),
    actions: {
      submit: "Lähetä",
    },
    sectionIndex: {
      title: "Osiot",
      missing: "{count} puuttuu",
      done: "Valmis",
      optional: "Vapaaehtoinen",
    },
    preview: {
      title: "Näin larppi näkyy listauksissa",
      note: "Päivittyy kirjoittaessasi.",
      signupNote:
        "Avoimen ilmoittautumisen larpit nostetaan esiin myös etusivulla, kun ilmoittautuminen on alkamassa tai käynnissä.",
      namePlaceholder: "Larpin nimi",
      noDate: "Ei vielä päivää",
      pill: {
        openUntil: "Auki {date} asti",
        opens: "Aukeaa {date}",
        openIndefinitely: "Ilmoittautuminen auki",
        over: "Ilmoittautuminen päättynyt",
        inviteOnly: "Vain kutsutut",
        cancelled: "Peruttu",
      },
    },
    requiredSummary: {
      allFilled: "Kaikki pakolliset kentät on täytetty.",
      stillEmpty: "Pakollisia kenttiä täyttämättä ({count}):",
    },
    alreadyListed: {
      title: "Onko larppi jo listattu?",
      message: (
        SearchLink: ({ children }: { children: ReactNode }) => JSX.Element,
      ) => (
        <>
          Tarkista ensin <SearchLink>haulla</SearchLink>. Uusintapelautukset
          saavat oman sivunsa; liitä ne jälkikäteen toisiinsa liittyviksi
          larpeiksi.
        </>
      ),
    },
    opennessUnspecified: {
      title: "Ei vielä tiedossa",
      description: "Jätä tämä valituksi, jos et tiedä kuka voi ilmoittautua.",
    },
    sections: {
      contact: {
        title: "Kuka olet?",
        loggedIn: (
          LogoutLink: ({ children }: { children: ReactNode }) => JSX.Element,
          ProfileLink: ({ children }: { children: ReactNode }) => JSX.Element,
        ) => (
          <p>
            Olet kirjautunut sisään tässä näkyvällä käyttäjätunnuksella. Jos et
            ole tässä mainittu henkilö, ole hyvä ja{" "}
            <LogoutLink>kirjaudu ulos</LogoutLink>. Jos tiedoissa on virheitä,
            korjaa virheet <ProfileLink>Kompassin profiilissasi</ProfileLink> ja
            kirjaudu sitten ulos ja uudestaan sisään.
          </p>
        ),
        notLoggedIn: (
          LoginLink: ({ children }: { children: ReactNode }) => JSX.Element,
        ) => (
          <>
            <p>
              Koska et ole kirjautunut sisään, on meidän kysyttävä nimeäsi ja
              sähköpostiosoitettasi. Halutessasi voit{" "}
              <LoginLink>kirjautua sisään</LoginLink> Kompassi-tunnuksellasi{" "}
              välttääksesi ylimääräisen byrokratian. Huomaathan, että jos
              kirjaudut sisään nyt, kaikki tallentamattomat muokkaukset
              menetetään.
            </p>
          </>
        ),
      },
      privacy: {
        title: "Yksityisyydensuojasi on meille tärkeää",
        message: (
          PrivacyPolicyLink: ({
            children,
          }: {
            children: ReactNode;
          }) => JSX.Element,
        ) => (
          <>
            <p>
              Nimeäsi ja sähköpostiosoitettasi käytetään ainoastaan näiden
              tietojen syöttäjän tunnistamiseksi. Jos valitsit yllä olevasi
              muussa roolissa tässä pelissä kuin &quot;
              <em>Ei mikään edellä mainituista</em>&quot;, voimme luovuttaa
              nimesi ja sähköpostiosoitteesi tämän pelin pelinjohtajalle kun
              pelinjohtaja on tunnistettu. Voimme tarvittaessa olla sinuun
              yhteydessä kysyäksemme lisätietoja antamistasi tiedoista tai
              selvittääksemme mahdollisia niihin liittyviä ongelmia.
            </p>

            <p>
              Henkilötietojasi ei käytetä muuhun tarkoitukseen tai jaeta
              kolmansille osapuolille. Lisätietoja tietosuojakäytännöistämme
              saat tutustumalla{" "}
              <PrivacyPolicyLink>tietosuojaselosteeseen</PrivacyPolicyLink>.
            </p>
          </>
        ),
        consentCheckbox: (
          <>
            Annan suostumukseni henkilötietojeni käsittelyyn yllä kuvatulla
            tavalla.
          </>
        ),
        consentShort: "suostumus henkilötietojen käsittelyyn",
      },
      larp: {
        title: "Larpin perustiedot",
        message: (
          <>
            <p>
              Nämä tiedot näytetään larppisivulla. Varaamme oikeuden muokata
              syöttämiäsi tietoja oikeellisuuden ja tyylin nimissä.
            </p>
            <p>
              Jos et ole tämän larpin pelinjohtaja, olethan erityisen tarkka
              siitä, mitä tietoja annat tässä. Ovatko larpin järjestäjät
              julkaisseet jossain tiedon, jonka olet lisäämässä? Jos eivät,
              pohdi tarkoin mitä tietoja voit lisätä ja mitä et.
            </p>
          </>
        ),
      },
      cancelled: {
        title: "Larpin peruminen",
        message: (
          <p>
            Jos larppi on peruutettu, ilmoita siitä tässä. Se näytetään edelleen
            listauksessa mutta peruttuna. Älä poista mitään tietoja poistetusta
            larpista, sillä näillä tiedoilla voi olla historiallista ja
            tutkimuksellista arvoa.
          </p>
        ),
      },
      time: {
        title: "Aika ja paikka",
        message: (
          <>
            <p>
              Jos larpin alku- ja loppupäivä on jo tiedossa, syötä ne tässä.
              Yksipäiväisille larpeille riittää syöttää vain alkupäivä.
            </p>
            <p>
              <strong>HUOM:</strong> Jätä nämä tyhjäksi, jos olet luomassa
              larppisivua kampanjalle (vrt. kampanjan yksittäinen peli),
              larpille josta on useita pelautuksia (vrt. yksittäinen pelautus)
              tai tapahtumasarjalle (vrt. yksittäinen tapahtuma sarjassa).
            </p>
          </>
        ),
      },
      location: {
        message: (
          <>
            Tässä voit syöttää pelipaikan nimen ja paikkakunnan, jossa se
            sijaitsee. Älä syötä katuosoitetta.
          </>
        ),
      },
      signup: {
        title: "Tietoja larppiin ilmoittautumisesta",
        message: (
          <>
            <p>
              Tässä voit syöttää tietoja siitä, kuka voi ilmoittautua tähän
              larppiin ja milloin.
            </p>
          </>
        ),
      },
      content: {
        title: "Larppisivun tekstisisältö",
        message: (
          <>
            Tässä voit antaa lyhyen fluffitekstin ja esittelyn larppisivua
            varten.
          </>
        ),
      },
      links: {
        title: "Linkit",
        message: (
          <>
            <p>
              Jos tiedät larpin kotisivun, pelaajan käsikirjan, valokuvien tai
              sosiaalisen median profiilin osoitteen, voit lisätä sen tähän.
              Voit lisätä useita linkkejä per kategoria ja halutessasi otsikon
              kullekin linkille.
            </p>
            <p>
              Harkitse, onko linkki jota olet lisäämässä tarkoitettu julkisesti
              jaettavaksi. Esimerkiksi joidenkin pelien pelaajan käsikirjat on
              suunnattu kaikille pelistä kiinnostuneille, toisissa vain
              pelaajaksi valituille.
            </p>
          </>
        ),
      },
      submit: {
        title: "Melkein valmista!",
        message: (
          <>
            <p>
              Olet melkein maalissa! Ennen kuin lähetät lomakkeen, tarkistathan
              antamasi tiedot huolellisesti. Pyyntösi voi vaatia
              ennakkotarkistusta ennen kuin larpin sivu voidaan julkaista.
              Riippuen siitä, mikä on roolisi suhteessa tähän larppiin,
              myöhemmät muokkauksesi voivat edellyttää ylläpitäjän tai
              pelinjohtajan hyväksyntää.
            </p>
            <p>
              Jos tuntuu siltä, että pyyntösi vaatii lisätietoja, tai haluat
              muutoin kertoa pyyntösi käsittelijälle jotain mikä ei sovi
              mihinkään yllä olevista kentistä, voit käyttää siihen alla olevaa
              viestikenttää. Huomaathan, että pyyntösi käsittelijä saattaa olla
              sivuston ylläpitäjä, moderaattori tai pelinjohtaja.
            </p>
          </>
        ),
        notLoggedIn: (
          <p>
            Ai niin, vielä yksi juttu! Koska et ole kirjautunut sisään, meidän
            täytyy varmistua siitä että olet tosiasiassa ihminen etkä
            esimerkiksi tulevien koneylivaltiaimme katala agentti. Hoidamme
            tämän halvimmalla ja hölmöimmällä mahdollisella tavalla.
          </p>
        ),
        attributes: {
          cat: {
            title: "Kissa",
            label: "Mikä eläin sanoo miau?",
            helpText: "Vai et muka ole robotti? Todista se!",
          },
        },
      },
    },
    subpages: {
      verificationRequired: {
        title: "Tarkista sähköpostisi!",
        message: (
          <>
            Vahvistusviesti on lähetetty antamaasi sähköpostiosoitteeseen.
            Napsauta vahvistusviestissä olevaa linkkiä vahvistaaksesi pyyntösi.
          </>
        ),
      },
      thanks: {
        title: "Kiitos!",
        message: (
          <>
            Kiitos panoksestasi! Moderaattorimme tarkistavat ehdottamasi
            muutoksen pikimmiten.
          </>
        ),
        backToFrontPage: "Takaisin etusivulle",
      },
    },
  },
  EditLarpPage: {
    title: "Muokkaa larppia",
    switchToCompactForm:
      "Vaihda kompaktiin lomakkeeseen (HUOM! Tallentamattomat muutokset menetetään!)",
    switchToFullForm:
      "Vaihda täyteen lomakkeeseen (HUOM! Tallentamattomat muutokset menetetään!)",
    policy: {
      VERIFIED: (
        <>
          Muokkauksesi tarkistetaan ennen julkaisua moderaattorin tai
          pelinjohtajan toimesta.
        </>
      ),
      AUTO_APPROVED: (
        <>
          Voit muokata tätä larppia ilman ennakkotarkistusta. Muokkauksesi
          tarkistetaan jälkikäteen moderaattorin toimesta.
        </>
      ),
      APPROVED: <>Voit muokata tätä larppia ilman ennakkotarkistusta.</>,
    },
  },
  LocalSignupSettings: {
    title: "Ilmoittautuminen Larp.fi:ssä",
    message:
      "Määritä, voivatko osallistujat ilmoittautua tähän tapahtumaan suoraan Larp.fi:ssä.",
    attributes: {
      localSignupStatus: {
        label: "Ilmoittautumistila",
        choices: {
          DISABLED: "Pois käytöstä — ilmoittautumislomaketta ei näytetä",
          PUBLIC: "Julkinen — kuka tahansa voi ilmoittautua",
          CODE_REQUIRED: "Vain kutsulla — vaatii koodin",
        },
      },
      localSignupCode: {
        label: "Kutsukoodi",
        helpText:
          "Osallistujien täytyy syöttää tämä koodi ilmoittautuakseen. Jaa se vain kutsutuille.",
      },
      relatedUserVisibility: {
        label: "Kuka näkee osallistujalistan?",
        choices: {
          GM: "Vain pelinjohtaja ja moderaattorit",
          PARTICIPANTS: "Kaikki ilmoittautuneet osallistujat",
        },
      },
    },
    actions: {
      save: "Tallenna ilmoittautumisasetukset",
    },
    settingsSaved: "Ilmoittautumisasetukset tallennettu.",
  },
  LocalSignupPage: {
    title: "Ilmoittautuminen",
    userSignupStatus: {
      choices: {
        CANCELLED: "Tämä larppi on peruttu.",
        DISABLED: "Ilmoittautuminen tähän tapahtumaan ei ole käytössä.",
        CODE_REQUIRED:
          "Tähän tapahtumaan voi ilmoittautua vain yksityisellä linkillä.",
        CAN_SIGN_UP: "Tapahtuman ilmoittautuminen Larp.fi:ssä on käynnissä!",
        LOCAL_SIGNUP_YES: "Olet ilmoittautunut tähän tapahtumaan!",
        LOCAL_SIGNUP_MAYBE:
          "Olet ilmoittautunut tähän tapahtumaan ehkä-vastauksella!",
        LOCAL_SIGNUP_NO:
          "Olet ilmoittautunut tähän tapahtumaan ei-vastauksella.",
      },
      actions: {
        signUp: "Ilmoittaudu tästä!",
        change: "Muuta ilmoittautumistasi tästä.",
      },
    },
    attributes: {
      displayName: { label: "Nimesi" },
      email: {
        label: "Sähköpostiosoite",
        helpText: "Vahvistuslinkki lähetetään tähän osoitteeseen.",
      },
      signupStatus: {
        label: "Osallistutko?",
        choices: {
          LOCAL_SIGNUP_YES: { title: "Kyllä", label: "Osallistun" },
          LOCAL_SIGNUP_MAYBE: { title: "Ehkä", label: "Ehkä osallistun" },
          LOCAL_SIGNUP_NO: { title: "Ei", label: "En osallistu" },
        },
      },
      visibility: {
        label: "Kuka näkee ilmoittautumisesi?",
        helpText:
          "Huom: pelinjohtaja näkee aina nimesi ja sähköpostiosoitteesi.",
        choices: {
          PARTICIPANTS: {
            title: "Kaikki osallistujat",
            label: "Kaikki osallistujat",
          },
          GM: { title: "Vain pelinjohtaja", label: "Vain pelinjohtaja" },
        },
      },
    },
    actions: {
      submit: "Ilmoittaudu tästä!",
      change: "Muuta ilmoittautumistasi tästä.",
      remove: "Poista ilmoittautuminen",
    },
    emailSent:
      "Vahvistusviesti on lähetetty. Tarkista sähköpostisi ja klikkaa linkkiä vahvistaaksesi ilmoittautumisesi.",
    verifyPage: {
      title: "Vahvista ilmoittautumisesi",
      message:
        "Klikkaa alla olevaa painiketta vahvistaaksesi ilmoittautumisesi tähän tapahtumaan.",
      actions: { verify: "Vahvista ilmoittautuminen" },
      alreadyVerified:
        "Ilmoittautumisesi on jo vahvistettu. Voit sulkea tämän sivun.",
    },
    cancelled: "Tämä larppi on peruttu.",
    disabled: "Ilmoittautuminen tähän tapahtumaan ei ole käytössä.",
    codeRequired:
      "Ilmoittautuminen tähän tapahtumaan on vain kutsulla. Tarvitset yksityisen linkin ilmoittautuaksesi.",
    signupVerified: "Ilmoittautumisesi on vahvistettu!",
  },
  RolesPage: {
    title: "Osallistujat",
    message:
      "Tämä on lista tähän tapahtumaan liitetyistä käyttäjistä ja ilmoittautumisista.",
    columns: {
      name: "Nimi",
      role: "Rooli",
      visibility: "Näkyvyys",
      signedUpAt: "Ilmoittautunut",
      email: "Sähköposti",
      verified: "Vahvistettu",
      actions: "Toiminnot",
    },
    visibility: {
      PARTICIPANTS: "Osallistujat",
      GM: "Pelinjohtaja",
      ONLY_ME: "Vain minä",
    },
    actions: {
      exportCsv: "Vie vieraslista (CSV)",
      remove: "Poista",
      manage: "Hallitse",
      confirmRemoveRole: "Poistetaanko tämä rooli? Toimintoa ei voi kumota.",
      confirmRemoveGmRole:
        "Varoitus: pelinjohtajaroolin poistaminen poistaa muokkausoikeutesi tähän larppiin. Poistetaanko silti?",
      confirmRemoveSignup:
        "Haluatko varmasti poistaa ilmoittautumisesi? Poistoa ei voi perua. Harkitse ilmoittautumistilasi muuttamista ”Ei”-vastaukseksi poistamisen sijaan.",
    },
    unauthenticatedSignups: {
      sectionTitle: "Vahvistamattomat ilmoittautumiset",
      badge: "vain sähköposti",
    },
    insufficientPrivileges:
      "Sinulla ei ole oikeutta nähdä tämän tapahtuman osallistujalistaa.",
    filters: {
      role: {
        title: "Rooli",
        all: "Kaikki",
        signups: "Ilmoittautumiset",
      },
    },
  },
  LarpAliasPage: {
    title: "Sivun osoite",
    lede: "Lyhyt osoite larpin sivulle. Jätä tyhjäksi poistaaksesi sen; sivu löytyy aina myös pysyvästä osoitteestaan.",
    currentAliasLabel: "Nykyinen lyhyt osoite",
    noAlias: "Lyhyttä osoitetta ei ole asetettu.",
    label: "Uusi lyhyt osoite",
    helpText: (url: string) => `Larpin sivu löytyy osoitteesta ${url}`,
    save: "Tallenna",
    errors: {
      invalidFormat:
        "Käytä vain pieniä kirjaimia a–z, numeroita ja niiden välissä yksittäisiä väliviivoja.",
      tooLong: (maxLength: number) =>
        `Osoite voi olla enintään ${maxLength} merkkiä pitkä.`,
      reserved: "Tämä osoite on varattu sivuston omaan käyttöön.",
      takenByLarp: "Toinen larppi käyttää jo tätä osoitetta.",
      takenByPage: "Sisältösivu käyttää jo tätä osoitetta.",
    },
  },
  LarpAliasesPage: {
    title: "Lyhyet osoitteet",
    lede: (count: number) =>
      `Lyhyt osoite puuttuu vielä ${count} larpilta. Kentissä on valmiina ehdotus; tyhjennä kenttä ohittaaksesi larpin. Tallennetut larpit poistuvat listalta.`,
    columns: {
      name: "Larppi",
      dates: "Ajankohta",
      alias: "Lyhyt osoite",
    },
    save: "Tallenna",
    saved: "Tallennettuja osoitteita: {count}",
    pagination: {
      title: "Sivut",
      previous: "Edelliset",
      next: "Seuraavat",
    },
  },
  LarpTagsPage: {
    title: "Tägää larppeja",
    lede: (count: number, untaggedOnly: boolean) =>
      untaggedOnly
        ? `Tägit puuttuvat vielä ${count} larpilta. Tägäämäsi larpit poistuvat listalta, kun tallennat.`
        : `${count} ${count === 1 ? "larppi" : "larppia"}. Tallennus muuttaa vain ne larpit, joiden tägejä muutit.`,
    show: {
      label: "Näytä",
      untagged: "Ilman tägejä",
      all: "Kaikki",
    },
    search: {
      label: "Hae nimellä",
      placeholder: "Larpin nimi…",
      submit: "Hae",
    },
    noTags: "Tägejä ei ole vielä.",
    createTag: "Luo ensimmäinen",
    columns: {
      name: "Larppi",
      dates: "Ajankohta",
      tags: "Tägit",
    },
    save: "Tallenna",
    saved: "Tägejä muutettu {count} larpilla",
    pagination: {
      title: "Sivut",
      previous: "Edelliset",
      next: "Seuraavat",
    },
  },
  MergeLarpPage: {
    eyebrow: "Moderaattori",
    title: "Yhdistä kaksoiskappale tähän sivuun",
    lede: "Valitse kaksoiskappale ja tiedot, jotka säilytetään. Kaksoiskappaleen sivu poistuu, kaikki siihen liitetty siirtyy tänne, ja sen osoitteet johtavat jatkossa tänne.",
    sides: {
      a: { tag: "A · tämä sivu", note: "Säilyy" },
      b: { tag: "B · kaksoiskappale", note: "Muuttuu uudelleenohjaukseksi" },
    },
    pick: {
      suggestions: "Näyttää kaksoiskappaleelta",
      noSuggestions:
        "Samannimistä larppia päällekkäisillä päivämäärillä ei löytynyt.",
      label: "Tai valitse mikä tahansa larppi",
      submit: "Vertaa",
    },
    change: "Vaihda",
    swap: "Toisin päin: säilytä toinen sivu",
    notFound: "Yhdistettävää larppia ei löytynyt.",
    form: {
      identical: "{count} kenttää samat",
      differ: "{count} kenttää eroaa",
      progress:
        "{auto} ratkaistu automaattisesti · {needed} odottaa valintaasi",
      status: {
        conflict: "Valitse",
        decided: "Valittu",
        filled: "Automaattinen · täytetty voittaa tyhjän",
        keepA: "Automaattinen · tämän sivun säilyy",
      },
      writeOwn: "Kirjoita oma",
      empty: "Tyhjä",
      yes: "Kyllä",
      no: "Ei",
      showMore: "Näytä kaikki",
      fields: {
        name: "Nimi",
        tagline: "Tunnuslause",
        type: "Tyyppi",
        language: "Kieli",
        openness: "Avoimuus",
        description: "Kuvaus",
        fluffText: "Fluffiteksti",
        locationText: "Pelipaikka",
        municipalityId: "Kunta",
        numPlayerCharacters: "Pelaajahahmoja",
        numTotalParticipants: "Osallistujia yhteensä",
        startsAt: "Alkamispäivä",
        endsAt: "Päättymispäivä",
        signupStartsAt: "Ilmoittautumisen alkamispäivä",
        signupEndsAt: "Ilmoittautumisen päättymispäivä",
        cancelledAt: "Peruttu",
        alias: "Lyhyt osoite",
        headerImageId: "Otsikkokuva",
      },
      fieldNotes: {
        alias: "Valitsematta jäänyt osoite ohjaa myös tänne.",
        headerImageId: "Valitsematta jäänyt kuva poistetaan.",
      },
      links: {
        title: "Linkit",
        hint: "Samat linkit yhdistetään. Poista rasti linkistä, jonka haluat pudottaa.",
        none: "Kummallakaan sivulla ei ole linkkejä.",
        origin: { a: "A", b: "B", both: "A + B" },
      },
      result: {
        title: "Lopputulos",
        linkCount: "{count} linkkiä",
        redirect: "B:n osoitteet ohjaavat pysyvästi tänne",
        irreversible: "Ei voi perua",
        pending: "{count} kenttää odottaa valintaa",
        allDecided: "Kaikki kentät valittu",
        submit: "Yhdistä B tähän sivuun",
        defaults: {
          title: "Miten oletukset valitaan",
          items: [
            "Samat kentät eivät vaadi mitään.",
            "Täytetty kenttä voittaa tyhjän.",
            "Tämän sivun lyhyt osoite ja otsikkokuva säilyvät, ellet valitse B:n.",
            "Kun sivuilla on eri arvot, valitset sinä.",
          ],
        },
      },
      errors: {
        stale:
          "Toinen sivuista muuttui valitessasi. Lataa sivu uudelleen ja tarkista valinnat.",
        undecided: "Osa kentistä odottaa vielä valintaa.",
        notFound: "Toista sivuista ei enää ole.",
        sameLarp: "Sivua ei voi yhdistää itseensä.",
        forbidden: "Vain moderaattorit voivat yhdistää sivuja.",
      },
    },
  },
  DeleteLarpPage: {
    title: "Larppisivun poistaminen",
    confirmation: (
      <>
        Jos olet sitä mieltä, että tätä larppisivua ei pitäisi olla olemassa,
        voit pyytää sen poistamista täällä. Annathan syyn poistopyynnölle.
        Poistopyynnöt käsittelee ylläpitäjä.
      </>
    ),
    submit: "Pyydä poistamista",
    adminNote: "Koska olet ylläpitäjä, tämä poistaa larpin välittömästi.",
    policy: {
      VERIFIED: (
        <>
          Jos tätä sivua ei mielestäsi pitäisi olla olemassa, voit pyytää sen
          poistamista täällä.
        </>
      ),
      APPROVED: <>Voit poistaa sivuja suoraan, koska olet ylläpitäjä.</>,
    },
  },
  ClaimLarpPage: {
    title: "Oletko pelinjohtaja tai järjestäjä? Ota sivu hallintaasi!",
    underConstruction: {
      title: "Rakenteilla",
      message: (
        <>
          Larppisivun haltuunottosivu on vielä rakenteilla. Sillä välin, jos
          jotain tarvitsee korjata saman tien, laita viesti Japsulle.
        </>
      ),
    },
    message: (
      <>
        <p>
          Tämän larpin pelinjohtaja tai järjestäjä ei ole vielä ottanut sivua
          hallintaansa. Sivulla näytetään pelistä vain perustiedot.
        </p>
        <p>
          Ottamalla sivun hallintaasi voit muokata pelin tietoja, lisätä
          linkkejä sosiaaliseen mediaan ja kuviin jne.
        </p>
        <p>
          Tarkistamme pelien hallintaanottopyynnöt verkostostamme
          varmistuaksemme siitä, että hallintaa pyytävä on oikeasti pelin
          pelinjohtaja tai järjestäjä.
        </p>
      </>
    ),
  },
  Larp: {
    title: "Larppi",
    listTitle: "Kaikki larpit",
    attributes: {
      emptyAttribute: "Tyhjä",
      name: {
        title: "Nimi",
        label: "Larpin nimi",
        helpText: (
          <>
            Jos tämä on uudelleenpelautus, voit mainita pelautuksen suluissa.
            Esimerkki: <em>Ennusmerkkejä (pelautus 2)</em>.
          </>
        ),
      },
      language: {
        title: "Kieli",
        label: "Mikä on larpin ensisijainen kieli?",
        helpText: (
          <>
            Jos valitsit <em>Muu</em>, tarkenna alla olevassa viestikentässä.
          </>
        ),
        choices: {
          fi: "suomi",
          en: "englanti",
          sv: "ruotsi",
          OTHER: "muu",
        },
        // The pill on the larp page, which must say on its own that it is about language.
        pill: {
          fi: "Suomeksi",
          en: "Englanniksi",
          sv: "Ruotsiksi",
          OTHER: "Muulla kielellä",
        },
      },
      openness: {
        title: "Avoimuus",
        label: "Kuka voi ilmoittautua tähän larppiin?",
        helpText: (
          <>
            <strong>Avoin pelaajahaku</strong> tarkoittaa, että kuka tahansa voi
            hakea tähän larppiin. Larppeja, joilla on avoin pelaajahaku,
            nostetaan etusivulla, kun ilmoittautuminen on käynnissä tai
            alkamassa. <strong>Kohdennettu pelaajahaku</strong> tarkoittaa, että
            larppi on suunnattu tietyn yhdistyksen tai yhteisön jäsenille.{" "}
            <strong>Kutsupeliin</strong> voivat osallistua vain pelinjohtajan
            kutsumat henkilöt. Jos peliin ilmoittaudutaan ostamalla lippu,
            valitse avoin pelaajahaku.
          </>
        ),
        choices: {
          OPEN: {
            title: "Avoin pelaajahaku",
            description: "Kuka tahansa voi hakea tähän larppiin.",
          },
          TARGETED: {
            title: "Kohdennettu pelaajahaku",
            description:
              "Tämä larppi on suunnattu tietyn yhdistyksen tai yhteisön jäsenille.",
          },
          INVITE_ONLY: {
            title: "Kutsupeli",
            description:
              "Vain pelinjohtajan kutsumat henkilöt voivat osallistua.",
          },
        },
      },
      type: {
        title: "Tyyppi",
        label: "Minkä tyyppinen larppi on kyseessä?",
        choices: {
          ONE_SHOT: {
            title: "One-shot",
            description:
              "Itsenäinen larppi, johon voi osallistua ilman odotusta siitä, että pelaaja olisi välttämättä osallistunut tiettyihin aiempiin larppeihin tai osallistuisi tuleviin.",
          },
          CAMPAIGN_LARP: {
            title: "Kampanjapeli",
            description:
              "Tämä larppi on osa suurempaa kampanjaa, ja vähintään merkittävän osan sen osallistujista odotetaan osallistuneen aiempiin kampanjan larppeihin tai osallistuvan tuleviin.",
          },
          CAMPAIGN: {
            title: "Kampanja",
            description:
              "Tämä on pääsivu kampanjalle, joka koostuu useista larpeista. Jokaisella kampanjan larpilla tulisi olla oma sivunsa (tyyppiä Kampanjalarppi).",
          },
          MULTIPLE_RUNS: {
            title: "Useita pelautuksia",
            description:
              "Tämä on pääsivu larpille, jolla on useita pelautuksia. Jokaisella pelautuksella tulisi olla oma sivunsa (tyyppiä One-shot).",
          },
          OTHER_EVENT: {
            title: "Muu tapahtuma",
            description:
              "Tämä on larppaamiseen liittyvä tapahtuma, joka ei itsessään ole larppi. Tällaisia tapahtumia voivat olla esimerkiksi conit, miitit ja skenaariofestivaalit.",
          },
          OTHER_EVENT_SERIES: {
            title: "Muiden tapahtumien sarja",
            description:
              "Tämä on sarja larppaamiseen liittyviä tapahtumia, jotka eivät itsessään ole larppeja.",
          },
        },
      },
      tagline: {
        title: "Tagline",
        label: "Larpin tagline",
        helpText: (
          <>
            Tässä voit tiivistää myyvästi muutamalla sanalla mistä larpissa on
            kyse. Tagline näytetään keskeisellä paikalla larpin nimen
            alapuolella. Löydät esimerkkejä larppien taglineistä palvelun
            etusivulta. Tagline voi olla vaikkapa muotoa &quot;
            <em>&lt;Adjektiivi&gt; larppi &lt;jostakin teemasta&gt;&quot;</em>;
            esimerkiksi &quot;<em>Jännittävä larppi aikamatkasta</em>&quot;.
          </>
        ),
      },
      dateRange: {
        title: "Ajankohta",
      },
      startsAt: {
        title: "Alkamispäivä",
        label: "Milloin larppi alkaa?",
        helpText: (
          <>
            Yksipäiväisille larpeille riittää asettaa tämä päivämäärä.
            Monipäiväisille larpeille syötä päivämäärä, jona
            <em>tapahtuma</em> alkaa, mukaan lukien kaikki työpajat tai
            offgame-päivät, jotka sijoittuvat varsinaisen ingame-ajan yhteyteen.
          </>
        ),
      },
      endsAt: {
        title: "Päättymispäivä",
        label: "Milloin larppi päättyy?",
        helpText: (
          <>
            Yksipäiväisille larpeille voit jättää tämän tyhjäksi.
            Monipäiväisille larpeille anna päivämäärä, jona <em>tapahtuma</em>{" "}
            päättyy.
          </>
        ),
      },
      signupStartsAt: {
        title: "Ilmoittautumisen alkamispäivä",
        label: "Milloin ilmoittautuminen alkaa?",
        helpText: (
          <>
            Etusivulla korostetaan larppeja, joilla on avoin ilmoittautuminen
            käynnissä tai alkamassa pian.
          </>
        ),
      },
      signupEndsAt: {
        title: "Ilmoittautumisen päättymispäivä",
        label: "Milloin ilmoittautuminen päättyy?",
        helpText: (
          <>
            Jos ilmoittautumisen alkamispäivä on asetettu mutta päättymispäivä
            ei, ilmoittautuminen näkyy avoimena larppin alkamispäivään saakka.
          </>
        ),
      },
      signupStatus: {
        title: "Ilmoittautuminen",
        choices: {
          upcoming: "Tulossa",
          inProgress: "Käynnissä",
          closed: "Päättynyt",
          openIndefinitely: <>Ilmoittautuminen auki</>,
          openUntil: (formattedDate: ReactNode) => (
            <>Ilmo auki {formattedDate} asti</>
          ),
          opensAt: (formattedDate: ReactNode) => (
            <>Ilmoittautuminen avautuu {formattedDate}</>
          ),
          openUntilShort: (formattedDate: ReactNode) => (
            <>Auki {formattedDate} asti</>
          ),
          opensShort: (formattedDate: ReactNode) => (
            <>Avautuu {formattedDate}</>
          ),
          over: <>Ilmoittautuminen ohi</>,
          inviteOnly: <>Kutsupeli</>,
          lookingForReservePlayers: <>Hakee varapelaajia</>,
          cancelled: <>Peruutettu</>,
        },
      },
      locationText: {
        title: "Pelipaikka",
        label: "Mikä on pelipaikan nimi?",
        helpText: (
          <>
            Tämä näytetään sellaisenaan larppisivulla. <strong>HUOM:</strong>{" "}
            Jos tapahtumapaikka on yksityisasunto tai vastaava, älä syötä
            osoitetta tai asukkaan nimeä. Jätä sen sijaan tämä kenttä tyhjäksi
            ja valitse vain paikkakunta.
          </>
        ),
      },
      municipality: {
        title: "Kunta",
        label: "Missä kunnassa pelipaikka sijaitsee?",
        helpText: (
          <>
            Jos kunta ei ole listalla, lisää se pelipaikkakenttään, niin
            ylläpitäjä hoitaa sen siitä eteenpäin.
          </>
        ),
      },
      fluffText: {
        title: "Fluffiteksti",
        label: "Kirjoita halutessasi lyhyt fluffiteksti larpista",
        helpText: (
          <>
            Monilla larpeilla on lyhyt ingame- tai ifgame-tekstinpätkä, jota
            käytetään kertomaan pelin tunnelmasta ja teemoista. Tekstinpätkä voi
            olla proosa- tai runomuodossa. Tämä teksti näytetään keskeisellä
            paikalla larpin sivulla. Kaksi rivinvaihtoa tuottaa
            kappaleenvaihdon; muita muotoiluja ei ole saatavilla. Suositusmitta
            on alle 1000 merkkiä. Fluffitekstin tulisi olla larpin
            ensisijaisella kielellä. Kurkista olemassa oleville larppisivuille
            löytääksesi esimerkkejä ja inspiraatiota fluffiteksteistä.
          </>
        ),
      },
      description: {
        title: "Kuvaus",
        label: "Kirjoita halutessasi lyhyt offgame-kuvaus larpista",
        helpText: (
          <>
            Voit halutessasi kirjoittaa tähän larpista lyhyen offgame-kuvauksen,
            johon voit sisällyttää esimerkiksi larpin teemoja, tyylilajin,
            premissin ym. Tekstissä voi käyttää Markdown-muotoiluja (lopputulos
            sanitoidaan; käytä järkeä äläkä yritä tehdä mitään jäynää).
            Suositusmitta on alle 1000 merkkiä. Kuvaus tulisi kirjoittaa larpin
            ensisijaisella kielellä. Kurkista olemassa oleville larppisivuille
            löytääksesi esimerkkejä ja inspiraatiota kuvausteksteistä.
          </>
        ),
      },
      links: {
        title: "Linkit",
        addLink: "Lisää linkki",
        removeLink: "Poista",
        undoRemove: "Kumoa",
        titlePlaceholder: "Otsikko (valinnainen)",
        titleRequiredPlaceholder: "Otsikko (pakollinen tälle tyypille)",
        columnType: "Tyyppi",
        columnUrl: "URL",
        columnTitle: "Otsikko",
        types: {
          HOMEPAGE: {
            title: "Pelin kotisivu",
            helpText: <></>,
          },
          PHOTOS: {
            title: "Kuvia pelistä",
            helpText: <>Suosi Larppikuvat.fi-linkkejä.</>,
          },
          SOCIAL_MEDIA: {
            title: "Sosiaalinen media",
            helpText: <></>,
          },
          PLAYER_GUIDE: {
            title: "Pelaajan käsikirja",
            helpText: (
              <>
                Pelaajan käsikirja on dokumentti, joka sisältää olennaisimmat
                pelaajille tarpeelliset tiedot larpista. Joissain yhteisöissä
                pelaajan käsikirjaa kutsutaan myös nimellä yleisinfo.
              </>
            ),
          },
          SIGNUP: {
            title: "Ilmoittautuminen",
            helpText: (
              <>
                Linkki suoraan larpin ilmoittautumislomakkeeseen tai muuhun
                ilmoittautumiseen käytettävään palveluun.
              </>
            ),
          },
          SOURCE: {
            title: "Lähde",
            helpText: (
              <>
                Mistä larpin tiedot ovat peräisin, esimerkiksi arkistoitu kopio
                vanhasta larppikalenterista.
              </>
            ),
          },
          OTHER: {
            title: "Muu",
            helpText: <></>,
          },
        },
      },
      relatedLarps: {
        title: "Suhteet muihin larppeihin",
        noRelatedLarps:
          "Tällä larpilla ei vielä ole suhteita muihin larppeihin.",
        actions: {
          add: {
            title: "Lisää suhde toiseen larppiin",
            actions: {
              submit: "Lisää suhde",
              swap: "Käännä suunta",
            },
            attributes: {
              relatedLarp: "Larppi, johon suhde lisätään",
            },
            loginRequired: {
              title: "Kirjaudu sisään lisätäksesi suhteita muihin larppeja",
              message:
                "Larppien välisten suhteiden lisääminen edellyttää sisäänkirjautumista.",
              actions: {
                login: "Kirjaudu sisään",
              },
            },
          },
          remove: {
            title: "Poista tämä larppien välinen suhde",
            label: "Poista suhde",
            confirmationByPolicy: {
              VERIFIED:
                "Haluatko varmasti poistaa tämän larppien välisen suhteen? Moderaattori tarkastaa suhteen poistopyynnön ennen sen toteuttamista.",
              AUTO_APPROVED:
                "Haluatko varmasti poistaa tämän larppien välisen suhteen? Moderaattori tarkastaa poiston sen toteuttamisen jälkeen.",
              APPROVED:
                "Haluatko varmasti poistaa tämän larppien välisen suhteen? Tämä toimenpide on välitön eikä sitä voi peruuttaa.",
            },
          },
        },
        errors: {
          alreadyRelated: "Nämä larpit ovat jo yhteydessä toisiinsa.",
        },
        attributes: {
          type: {
            title: "Suhteen tyyppi",
            choices: {
              SEQUEL: "on jatko-osa larpille",
              SPINOFF: "on spin-off larpista",
              IN_CAMPAIGN: "kuuluu kampanjaan",
              IN_SERIES: "kuuluu sarjaan",
              RUN_OF: "on pelautus larpista",
              RERUN_OF: "on uudelleenpelautus larpista",
              PLAYED_AT: "pelattiin tapahtumassa",
            },
          },
        },
      },
      leftRelatedLarps: {
        title: "Tähän larppiin liittyvät larpit (relaation vasen puoli)",
        label: "Suhteen vasen puoli",
        types: {
          SEQUEL: "Tämä on jatko-osa larpille",
          SPINOFF: "Tämä on spin-off larpista",
          IN_CAMPAIGN: "Tämä larppi kuuluu kampanjaan",
          IN_SERIES: "Tämä tapahtuma kuuluu sarjaan",
          RUN_OF: "Tämä on pelautus larpista",
          RERUN_OF: "Tämä on uudelleenpelautus larpista",
          PLAYED_AT: "Tämä larppi pelattiin tapahtumassa",
        },
      },
      rightRelatedLarps: {
        title: "Tähän larppiin liittyvät larpit (relaation oikea puoli)",
        label: "Suhteen oikea puoli",
        types: {
          SEQUEL: "on jatko-osa tälle larpille",
          SPINOFF: "on tämän larpin spinoff",
          IN_CAMPAIGN: "on larppi tässä kampanjassa",
          IN_SERIES: "on tapahtuma tässä sarjassa",
          RUN_OF: "on pelautus tästä larpista",
          RERUN_OF: "on uudelleenpelautus tästä larpista",
          PLAYED_AT: "pelattiin tässä tapahtumassa",
        },
      },

      isClaimedByGm: {
        title: "Pelinjohtajan hallinnassa",
        message: <>Pelinjohtaja hallinnoi tämän sivun sisältöä.</>,
        youAreTheGm: <>Hallinnoit tämän sivun sisältöä pelinjohtajana.</>,
      },
      numPlayerCharacters: {
        title: <>Pelaaja&shy;hahmoja</>,
        label: "Kuinka monta pelaajahahmoa tässä larpissa on?",
        helpText: (
          <>
            Jos tässä larpissa erotellaan pelaajahahmot ja ei-pelaajahahmot
            (NPC:t), sisällytä tähän lukumäärään vain pelaajahahmot.
          </>
        ),
      },
      numTotalParticipants: {
        title: <>Osallistujia yhteensä</>,
        label: "Kuinka monta osallistujaa tässä larpissa on yhteensä?",
        helpText: (
          <>Sisältäen pelaajat, pelinjohtajat, järjestäjät, apulaiset ym.</>
        ),
      },
      numParticipants: {
        title: "Osallistujamäärä",
        format(
          numPlayerCharacters: number | null,
          numTotalParticipants: number | null,
        ) {
          const aPlayerCharacters = numPlayerCharacters === 1 ? "" : "a";
          const aTotalParticipants = numTotalParticipants === 1 ? "" : "a";

          if (numPlayerCharacters && numTotalParticipants) {
            return `${numPlayerCharacters} pelaajahahmo${aPlayerCharacters}, ${numTotalParticipants} osallistuja${aTotalParticipants} yhteensä`;
          } else if (numTotalParticipants) {
            return `${numTotalParticipants} osallistuja${aTotalParticipants} yhteensä`;
          } else if (numPlayerCharacters) {
            return `${numPlayerCharacters} pelaajahahmo${aPlayerCharacters}`;
          } else {
            return null;
          }
        },
      },
      isCancelled: {
        title: "Peruutettu",
        label: "Tämä larppi on peruutettu",
      },
    },
    actions: {
      showAll: {
        title: "Näytä ihan kaikki",
        active: "Näytetään ihan kaikki (ml. kampanjasivut, miitit ym).",
        inactive:
          "Näytetään vain varsinaiset pelautukset (ei kampanjasivuja, miittejä ym).",
      },
    },
    filters: {
      type: {
        title: "Tyyppi",
        default: "Oletustyypit (one-shotit ja kampanjapelit)",
        all: "Kaikki tyypit",
      },
      language: {
        title: "Kieli",
        all: "Kaikki kielet",
      },
      openness: {
        title: "Avoimuus",
      },
      cancelled: {
        title: "Perutut",
        hide: "Piilota perutut larpit",
        show: "Näytä myös perutut larpit",
        only: "Näytä vain perutut larpit",
      },
    },
    /** Serializable attributes for client-side LarpTable component */
    clientAttributes: {
      name: { title: "Nimi" },
      locationText: { title: "Paikka" },
      municipality: { title: "Kunta" },
      language: {
        title: "Kieli",
        choices: {
          fi: "suomi",
          en: "englanti",
          sv: "ruotsi",
          OTHER: "muu",
        },
      },
      type: {
        title: "Tyyppi",
        choices: {
          ONE_SHOT: { title: "One-shot" },
          CAMPAIGN_LARP: { title: "Kampanjapeli" },
          CAMPAIGN: { title: "Kampanja" },
          MULTIPLE_RUNS: { title: "Useita pelautuksia" },
          OTHER_EVENT: { title: "Muu tapahtuma" },
          OTHER_EVENT_SERIES: { title: "Muiden tapahtumien sarja" },
        },
      },
      dateRange: { title: "Päivämäärät" },
      yearHeaders: {
        upcoming: "(tulossa)",
        past: "(menneet)",
        noDate: "Päivämäärä ei tiedossa",
        larp: { singular: "larppi", plural: "larppia" },
      },
      role: {
        title: "Oma rooli",
        choices: {
          EDITOR: "Muokkausoikeutettu",
          CREATED_BY: "Luonut sivun",
          GAME_MASTER: "Pelinjohtaja",
          TEAM_MEMBER: "Tiimin jäsen",
          VOLUNTEER: "Vapaaehtoinen",
          PLAYER: "Pelaaja",
          FAVORITE: "Merkinnyt suosikiksi",
          LOCAL_SIGNUP_YES: "Ilmoittautunut (kyllä)",
          LOCAL_SIGNUP_MAYBE: "Ilmoittautunut (ehkä)",
          LOCAL_SIGNUP_NO: "Ilmoittautunut (ei)",
        },
      },
    },
    yearHeaders: {
      upcoming: (year: number) => `Tulossa ${year}`,
      past: (year: number) => `Menneet ${year}`,
      noDate: "Päivämäärä ei tiedossa",
    },
    tableFooter: (count: number, totalCount: number) => (
      <>
        Näytetään {count} larppi{count === 1 ? "" : "a"} (yhteensä {totalCount}
        ).
      </>
    ),
  },
  ModerationRequest: {
    listTitle: "Moderointipyynnöt",
    singleTitle: "Moderointipyyntö",
    eyebrow: "Moderaattori",
    tabs: {
      label: "Moderointipyynnöt",
      open: "Avoimet",
      resolved: "Käsitellyt",
      all: "Kaikki",
    },
    resolvedTitle: "Käsitellyt pyynnöt",
    allTitle: "Kaikki pyynnöt",
    actionLabels: {
      CREATE: "Uusi larppi",
      UPDATE: "Muokkaus",
      CLAIM: "Omistajuus",
      DELETE: "Poisto",
      MERGE: "Yhdistäminen",
    },
    queue: {
      lede: (decisions: number, checks: number) =>
        decisions + checks === 0
          ? "Mikään ei odota moderaattoria."
          : `${decisions} ${decisions === 1 ? "pyyntö odottaa" : "pyyntöä odottaa"} päätöstä ja ${checks} ${checks === 1 ? "muokkaus on" : "muokkausta on"} jo sivustolla tarkistusta odottamassa.`,
      pendingVerification: (count: number) =>
        `Lisäksi ${count} ${count === 1 ? "pyyntö odottaa" : "pyyntöä odottaa"}, että lähettäjä vahvistaa sähköpostiosoitteensa.`,
      sections: {
        VERIFIED: {
          title: "Odottaa päätöstä",
          description:
            "Nämä eivät näy sivustolla ennen kuin moderaattori hyväksyy ne. Vanhimmat ensin.",
          empty: "Mikään ei odota päätöstä.",
          button: "Käsittele",
        },
        AUTO_APPROVED: {
          title: "Sivustolla, odottaa tarkistusta",
          description:
            "Nämä menivät sivustolle heti, koska lähettäjään luotetaan. Tarkista, että ne näyttävät oikeilta. Vanhimmat ensin.",
          empty: "Mikään ei odota tarkistusta.",
          button: "Tarkista",
        },
      },
      age: (days: number) => (days === 0 ? "tänään" : `${days} pv`),
      signedIn: "kirjautunut",
      notSignedIn: "ei kirjautunut",
      olderOpen: "Tästä larpista on avoinna vanhempi pyyntö.",
      recentlyResolved: "Äskettäin käsitellyt",
      allResolved: "Kaikki käsitellyt pyynnöt",
    },
    chips: {
      fields: (count: number) =>
        `${count} ${count === 1 ? "kenttä" : "kenttää"}`,
      role: "lisää roolin",
      linksAdded: (count: number) =>
        `+${count} ${count === 1 ? "linkki" : "linkkiä"}`,
      linksRemoved: (count: number) =>
        `−${count} ${count === 1 ? "linkki" : "linkkiä"}`,
      tagsAdded: (count: number) =>
        `+${count} ${count === 1 ? "tägi" : "tägiä"}`,
      tagsRemoved: (count: number) =>
        `−${count} ${count === 1 ? "tägi" : "tägiä"}`,
      relationsAdded: (count: number) =>
        `+${count} ${count === 1 ? "liittyvä larppi" : "liittyvää larppia"}`,
      relationsRemoved: (count: number) =>
        `−${count} ${count === 1 ? "liittyvä larppi" : "liittyvää larppia"}`,
      marksCancelled: "merkitsee larpin perutuksi",
      noChanges: "ei muutoksia",
    },
    list: {
      outcome: "Ratkaisu",
      status: "Tila",
      action: "Pyyntö",
      any: "Kaikki",
      count: (count: number) =>
        `${count} ${count === 1 ? "pyyntö" : "pyyntöä"}`,
      by: (name: string) => `käsitteli ${name}`,
      empty: "Näillä rajauksilla ei löydy pyyntöjä.",
      pagination: {
        title: "Sivut",
        previous: "Uudemmat",
        next: "Vanhemmat",
      },
    },
    detail: {
      back: "Moderointijono",
      position: (position: number, total: number) => `${position} / ${total}`,
      previous: "Edellinen",
      next: "Seuraava",
      titles: {
        CREATE: (name: string) => `Uusi larppi ${name}`,
        UPDATE: (name: string) => `Muokkaus: ${name}`,
        CLAIM: (name: string) => `Omistajuus: ${name}`,
        DELETE: (name: string) => `Poisto: ${name}`,
        MERGE: (name: string) => `Yhdistäminen: ${name}`,
      },
      unknownLarp: "tuntematon larppi",
      openLarp: "Avaa larpin sivu",
      handled: (status: string, name: string) => `${status}: ${name}`,
      openHandledLarp: "avaa sivu",
      sections: {
        message: "Lähettäjän viesti",
        details: "Larpin tiedot",
        role: "Rooli",
        links: "Linkit",
        tags: "Tägit",
        related: "Liittyvät larpit",
        notApplied: "Ei toteutettu",
      },
      notAppliedHelp:
        "Moderaattori jätti nämä pois hyväksyessään muun osan pyynnöstä.",
      columns: {
        now: "Nyt",
        afterApproval: "Hyväksynnän jälkeen",
        beforeEdit: "Ennen muokkausta",
        liveNow: "Sivustolla nyt",
        before: "Ennen",
        after: "Jälkeen",
      },
      leftEmpty: "Jätetty tyhjäksi:",
      addLink: "Lisää",
      removeLink: "Poista",
      addTag: "Lisää",
      removeTag: "Poista",
      addRelation: "Lisää",
      removeRelation: "Poista",
      becomes: (name: string, role: string) => `${name}: ${role}`,
      alreadyHasRole: "Hänellä on jo tämä rooli.",
      decision: {
        title: "Päätös",
        changes: (count: number) =>
          `${count} ${count === 1 ? "ehdotettu muutos" : "ehdotettua muutosta"}`,
        approveAll: "Hyväksy kaikki {count} muutosta",
        approveSome: "Hyväksy {count}/{total} muutosta",
        approve: "Hyväksy",
        approveCreate: "Hyväksy ja luo larppi",
        approveDelete: "Hyväksy ja poista",
        reject: "Hylkää",
        untickHelp:
          "Poista rasti muutoksesta jättääksesi sen pois. Muut muutokset toteutetaan, ja pois jätetyt jäävät näkyviin pyyntöön.",
      },
      check: {
        title: "Tarkistus",
        description:
          "Tämä muokkaus meni sivustolle ilman moderaattoria, koska lähettäjään luotetaan. Tarkista larpin sivu ja merkitse muokkaus tarkistetuksi, tai korjaa korjattava suoraan sivulla.",
        submit: "Näyttää hyvältä, merkitse tarkistetuksi",
        fix: "Korjaa sivulla",
      },
      pendingVerification:
        "Lähettäjä ei ole vielä vahvistanut sähköpostiosoitettaan. Pyynnöstä voi päättää, kun hän on vahvistanut sen.",
      outcome: {
        title: "Ratkaisu",
        resolvedBy: "Käsittelijä",
        resolvedAt: "Käsitelty",
        reason: "Perustelu",
        notResolved: "Ei käsitelty",
      },
      submitter: {
        title: "Lähettäjä",
        signedIn: "Oli kirjautunut lähettäessään",
        notSignedIn: "Ei ollut kirjautunut lähettäessään",
        history: "Muut pyynnöt",
        noHistory: "Ei muita pyyntöjä.",
      },
      larpRequests: {
        title: "Tämän larpin pyynnöt",
        current: "tämä pyyntö",
      },
    },
    changes: {
      noChanges: "Ei muutoksia larpin tietoihin.",
      boolean: {
        true: "Kyllä",
        false: "Ei",
      },
      olderPendingWarning: (count: number) => (
        <>
          Tälle larpille on {count} vanhempi{count === 1 ? "" : "a"}{" "}
          ratkaisematon{count === 1 ? "" : "ta"} pyyntö{count === 1 ? "" : "ä"}.
          Käsittele pyynnöt järjestyksessä vanhimmasta alkaen.
        </>
      ),
    },
    attributes: {
      createdAt: {
        title: "Pyynnön ajankohta",
      },
      name: {
        title: "Larpin nimi",
        unknown: "Larpin nimeä ei ole asetettu",
      },
      submitterName: {
        title: "Lähettäjän nimi",
        label: "Nimesi",
        helpText:
          "Ei tarvitse olla passinimesi, kunhan suomalaiset larppaajat tuntevat sinut tällä nimellä.",
      },
      submitterEmail: {
        title: "Lähettäjän sähköpostiosoite",
        label: "Sähköpostiosoitteesi",
        helpText: "Vahvistusviesti lähetetään tähän osoitteeseen.",
      },
      submitterRole: {
        title: "Lähettäjän ilmoittama rooli pelissä",
        label: "Mikä on roolisi tässä larpissa?",
        choices: {
          GAME_MASTER: {
            title: "Pelinjohtaja",
            label:
              "Olen tämän larpin pelinjohtaja tai tapahtuman pääjärjestäjä",
          },
          TEAM_MEMBER: {
            title: "Tiimin jäsen",
            label:
              "Olen pelinjohto-/järjestelytiimin jäsen (työskentelen ennen tapahtumaa)",
          },
          VOLUNTEER: {
            title: "Vapaaehtoinen",
            label:
              "Olen vapaaehtoinen, avustaja tai NPC (työskentelen tapahtuman aikana)",
          },
          PLAYER: {
            title: "Pelaaja",
            label:
              "Pelasin pelaajahahmoa tässä larpissa tai minut on valittu pelaamaan siinä",
          },
          NONE: {
            title: "Muu tai ei roolia",
            label: "Ei mikään edellä mainituista",
          },
        },
      },
      status: {
        title: "Pyynnön tila",
        choices: {
          PENDING_VERIFICATION: {
            title: "Odottaa sähköpostivahvistusta",
            label: "Sähköpostivahvistusta odottava pyyntö",
          },
          VERIFIED: {
            title: "Odottaa moderaattorin hyväksyntää",
            label: "Moderaattorin hyväksyntää odottava pyyntö",
          },
          AUTO_APPROVED: {
            title: "Julkaistu (odottaa moderaattorin tarkistusta)",
            label:
              "Moderaattorin tarkistusta odottava automaattisesti hyväksytty pyyntö",
          },
          APPROVED: {
            title: "Hyväksytty",
            label: "Hyväksytty pyyntö",
          },
          REJECTED: {
            title: "Hylätty",
            label: "Hylätty pyyntö",
          },
          WITHDRAWN: {
            title: "Peruttu",
            label: "Peruttu pyyntö",
          },
        },
      },
      isResolved: {
        title: "Pyynnön tila",
        choices: {
          true: {
            label: "Käsitelty moderointipyyntö",
          },
          false: {
            label: "Käsittelyä odottava moderointipyyntö",
          },
        },
      },
      message: {
        title: "Lähettäjän viesti",
        label: "Viesti pyynnön käsittelijälle",
        helpText:
          "On täysin okei jättää tämä kenttä tyhjäksi, jos sinulla ei ole lisättävää.",
      },
      resolvedMessage: {
        label: "Käsittelijän viesti",
        helpText: (
          <>
            Tässä voit halutessasi perustella ratkaisusi. Perustelu näkyy muille
            moderaattoreille ja pelinjohtajalle. Ole kohtelias perusteluissasi:
            jos lähettäjä pyytää omia tietojaan, perustelu sisällytetään
            toimitettaviin tietoihin.
          </>
        ),
      },
    },
    actions: {
      deleteAdminOnly: "Vain ylläpitäjä voi hyväksyä poistopyyntöjä.",
    },
    messages: {
      approvedAutomaticallyBecauseUserIs: (role: UserRole) => {
        let roleName: string;
        if (role === UserRole.ADMIN) {
          roleName = "ylläpitäjä";
        } else if (role === UserRole.MODERATOR) {
          roleName = "moderaattori";
        } else {
          throw new Error(`Not implemented: ${role}`);
        }
        return `Hyväksytty automaattisesti, koska lähettäjä on ${roleName}.`;
      },
      mergedFrom: (name: string, id: string) =>
        `Yhdistetty larpista ”${name}” (${id}).`,
    },
  },
  VerificationCodePage: {
    title: "Pyynnön vahvistaminen",
    message: "Napsauta alla olevaa painiketta vahvistaaksesi pyyntösi.",
    actions: {
      verify: "Vahvista pyyntöni",
    },
    errors: {
      notPendingVerification: {
        title: "Pyyntö ei edellytä vahvistusta",
        message: (
          <>
            <p>
              Tämä pyyntö ei edellytä sähköpostivahvistusta. Se on voitu jo
              vahvistaa tai käsitellä ilman vahvistusta.
            </p>
            <p>
              Jos uskot tämän olevan virhe, ota yhteyttä sivuston ylläpitäjään.
            </p>
          </>
        ),
      },
    },
  },
  SearchPage: {
    title: "Haku",
    resultsTitle: "Hakutulokset haulle ”{query}”",
    searchTerm: {
      title: "Hakusana",
      placeholder: "Hae larppeja ja sivuja",
    },
    submit: "Hae",
    prompt:
      "Haku löytää larpit nimen, taglinen, kuvauksen ja fluffitekstin perusteella sekä infosivut otsikon ja tekstin perusteella. Sanat löytyvät myös taivutettuina.",
    pages: "Sivut",
    larps: "Larpit",
    noResults: "Haulla ei löytynyt mitään. Kokeile vähempiä tai eri sanoja.",
    showMore: "Näytä lisää larppeja",
    rateLimited:
      "Liian monta hakua lyhyessä ajassa. Odota hetki ja hae uudelleen.",
  },
  User: {
    singleTitle: "Käyttäjä",
    listTitle: "Käyttäjät",
    privacyWarning: (
      PrivacyPolicyLink: ({ children }: { children: ReactNode }) => JSX.Element,
    ) => (
      <>
        <strong>HUOM:</strong> Alla olevia tietoja saa käyttää{" "}
        <em>ainoastaan</em>{" "}
        <PrivacyPolicyLink>tietosuojakäytännön</PrivacyPolicyLink> mukaisiin
        tarkoituksiin.
      </>
    ),
    attributes: {
      email: {
        title: "Sähköposti",
      },
      name: {
        title: "Nimi",
      },
      emailVerified: {
        title: "Sähköposti vahvistettu",
      },
      role: {
        title: "Rooli",
        choices: {
          NOT_VERIFIED: {
            title: "Ei vahvistettu",
          },
          VERIFIED: {
            title: "Vahvistettu",
          },
          MODERATOR: {
            title: "Moderaattori",
          },
          ADMIN: {
            title: "Ylläpitäjä",
          },
        },
      },
    },
  },
  OwnLarpsPage: {
    title: "Omat larpit",
    lede: "Larpit, joita järjestät, joita olet pelannut tai jotka olet merkinnyt suosikiksi. Vain sinä näet tämän listan.",
    filters: {
      label: "Näytä",
      all: "Kaikki",
      organizing: "Järjestän",
      played: "Pelatut",
      favourites: "Suosikit",
    },
    noDate: "Päivämäärä ei tiedossa",
    larpCount: (count: number) =>
      `${count} ${count === 1 ? "larppi" : "larppia"}`,
    showMore: (count: number, year: number) =>
      `Näytä vuoden ${year} loput ${count} ${count === 1 ? "larppi" : "larppia"}`,
    roleTags: {
      EDITOR: "Muokkaaja",
      CREATED_BY: "Lisäämäsi",
      GAME_MASTER: "Pelinjohtaja",
      TEAM_MEMBER: "Tiimi",
      VOLUNTEER: "Vapaaehtoinen",
      PLAYER: "Pelaaja",
      FAVORITE: "Suosikki",
      LOCAL_SIGNUP_YES: "Ilmoittautunut",
      LOCAL_SIGNUP_MAYBE: "Ehkä",
      LOCAL_SIGNUP_NO: "Ei tule",
    },
    pendingEdits: "Odottavat muokkaukseni",
    downloadCalendar: "Lataa larppini (.ics)",
    calendarName: "Larp.fi – Omat larpit",
    empty: {
      all: "Täällä ei ole vielä larppeja.",
      organizing: "Sinua ei ole merkitty minkään larpin järjestäjäksi.",
      played: "Et ole merkinnyt yhtään larppia pelatuksi.",
      favourites: "Sinulla ei ole vielä suosikkilarppeja.",
    },
    missing: {
      title: "Puuttuuko jotain?",
      message:
        "Merkitse larppeja pelatuiksi tai suosikeiksi niiden sivuilla. Järjestäjäroolit tulevat larpin omaksi merkitsemisestä tai moderaattoreilta.",
      browse: "Selaa kaikkia larppeja",
    },
  },
  RelatedUser: {
    title: "Liitetyt käyttäjät",
    message: "Tämä on lista käyttäjistä, jotka on liitetty tähän larppiin.",
    attributes: {
      role: {
        title: "Rooli",
        label: "Käyttäjän rooli tässä larpissa",
        choices: {
          EDITOR: {
            title: "Muokkausoikeutettu",
          },
          CREATED_BY: {
            title: "Luonut sivun",
          },
          GAME_MASTER: {
            title: "Pelinjohtaja",
          },
          TEAM_MEMBER: {
            title: "Tiimin jäsen",
          },
          VOLUNTEER: {
            title: "Vapaaehtoinen",
          },
          PLAYER: {
            title: "Pelaaja",
          },
          FAVORITE: {
            title: "Merkinnyt suosikiksi",
          },
          LOCAL_SIGNUP_YES: {
            title: "Ilmoittautunut (kyllä)",
          },
          LOCAL_SIGNUP_MAYBE: {
            title: "Ilmoittautunut (ehkä)",
          },
          LOCAL_SIGNUP_NO: {
            title: "Ilmoittautunut (ei)",
          },
        },
      },
    },
    filters: {
      role: {
        title: "Rooli",
        default: "Oletusroolit (PJ, tiimin jäsen, vapaaehtoinen tai pelaaja)",
        all: "Kaikki roolit",
      },
    },
  },
  Page: {
    listTitle: "Sisältösivut",
    singleTitle: "Sisältösivu",
    editTitle: "Muokkaa sisältösivua",
    newTitle: "Uusi sisältösivu",
    deleteTitle: "Poista sisältösivu",
    deleteConfirmation:
      "Sivu ja sen otsikkokuva poistetaan pysyvästi. Muunkieliset sivut säilyvät.",
    attributes: {
      slug: {
        title: "Tekninen nimi",
        helpText:
          "Pieniä kirjaimia, numeroita ja yhdysmerkkejä. Kauttaviivan sisältävä nimi, kuten larppaus/aloittaminen, näytetään sivuston juuressa (/larppaus/aloittaminen), muut sivut polun /page/ alla. Nimen muuttaminen rikkoo linkit vanhaan osoitteeseen.",
      },
      title: {
        title: "Otsikko",
      },
      ingress: {
        title: "Ingressi",
        helpText: "Näytetään sivun yläosassa otsikon alla.",
        frontPageHelpText: "Näytetään etusivulla otsikon alla.",
      },
      content: {
        title: "Sisältö",
        helpText: "Näytetään sivun yläosan alapuolella.",
      },
      language: {
        title: "Kieli",
      },
      menuPosition: {
        title: "Järjestys tietovalikossa",
        helpText:
          "Sivut, joilla on järjestysnumero, näkyvät kielensä ”Larppaaminen?” -valikossa pienimmästä alkaen. Jätä tyhjäksi, jos sivua ei näytetä valikossa.",
      },
      specialRole: {
        title: "Erityisrooli",
        helpText: "Antaa sivulle sisällön lisäksi omaa toiminnallisuutta.",
        none: "Ei mitään",
        choices: {
          DISCORD: "Discord-kutsulinkki sisäänkirjautuneille",
        },
      },
    },
    errors: {
      invalid:
        "Teknisessä nimessä saa olla vain pieniä kirjaimia, numeroita, yhdysmerkkejä ja sanojen välisiä kauttaviivoja.",
      reserved:
        "Tekninen nimi ei saa alkaa sanalla, jota sivusto käyttää jo muuhun.",
      taken: "Tällä teknisellä nimellä on jo sivu tällä kielellä.",
      protected: "Tätä sivua ei voi nimetä uudelleen eikä poistaa.",
    },
    actions: {
      headerImage: {
        title: "Otsikkokuva",
      },
      view: {
        title: "Näytä sivu",
        label: "Näytä",
      },
      newPage: {
        title: "Luo uusi sisältösivu",
        label: "Uusi sivu",
      },
      create: {
        title: "Luo sivu",
      },
      rename: {
        title: "Vaihda tekninen nimi",
      },
      delete: {
        title: "Poista sivu",
        label: "Poista",
      },
      cancel: {
        title: "Peruuta",
      },
      edit: {
        title: "Muokkaa tätä sivua",
        label: "Muokkaa",
      },
      submit: {
        title: "Tallenna muutokset",
      },
      joinDiscord: {
        title: "Liity Discordiin",
      },
    },
  },
  ContactPage: {
    title: "Ota yhteyttä",
    contactForm: (
      <p>
        Larp.fi:n ylläpitäjän tavoitat alla olevalla yhteydenottolomakkeella tai
        sähköpostitse osoitteesta <em>larpit-fi ät tracon.fi</em>.
      </p>
    ),
  },
  LarpListPage: {
    eyebrow: "Arkisto",
    timeline: "Larpit vuosittain",
    yearBar: (year: number, count: string) =>
      `${year}: ${count} ${count === "1" ? "larppi" : "larppia"}`,
    chips: {
      type: {
        default: "Larpit",
        other: "Muut",
        all: "Kaikki",
        pick: "Tyypit",
        selected: (count: number) => `${count} tyyppiä`,
      },
      language: {
        all: "Kaikki",
      },
      openness: {
        all: "Kaikki",
        OPEN: "Avoin",
        TARGETED: "Kohdennettu",
        INVITE_ONLY: "Kutsupeli",
      },
      cancelled: {
        hide: "Piilota",
        show: "Näytä",
        only: "Näytä vain",
      },
    },
    larpCount: (count: string) =>
      `${count} ${count === "1" ? "larppi" : "larppia"}`,
    upcoming: "tulevat",
    past: "menneet",
    showOthers: (count: string, year: string) =>
      `Näytä vuoden ${year} muut ${count} ${count === "1" ? "larppi" : "larppia"}`,
    showYear: (count: string, year: string) =>
      count === "1"
        ? `Näytä vuoden ${year} larppi`
        : `Näytä vuoden ${year} ${count} larppia`,
    showUndated: (count: string) =>
      `Näytä ${count} ${count === "1" ? "larppi" : "larppia"} ilman päivämäärää`,
    noDate: "Päivämäärä puuttuu",
    empty: "Yksikään larppi ei vastaa näitä suodattimia.",
  },
  Tag: {
    title: "Tägi",
    listTitle: "Tägit",
    indexEyebrow: "Selaa teemoittain",
    indexIntro:
      "Moderaattorien ylläpitämiä teemoja, lajityyppejä ja miljöitä. Kullakin larpilla on niistä muutama.",
    summary: (tagCount: string, larpCount: string) =>
      `${tagCount} ${tagCount === "1" ? "tägi" : "tägiä"} ${larpCount} larpilla`,
    larpCount: (count: string) =>
      `${count} ${count === "1" ? "larppi" : "larppia"}`,
    upcomingCount: (count: string) => `${count} tulossa`,
    firstIn: (year: number) => `ensimmäinen vuonna ${year}`,
    allTags: "Kaikki tägit",
    browseAll: "Selaa kaikkia tägejä",
    browseByTheme: "Selaa teemoittain",
    pick: "Valitse tägi",
    empty: "Tägejä ei vielä ole.",
    sort: {
      label: "Järjestys",
      used: "Käytetyimmät",
      name: "Nimi",
      created: "Uusimmat",
    },
    actions: {
      newTag: "Uusi tägi",
      tagLarps: "Tägää larppeja",
      editTag: "Muokkaa tägiä",
      edit: (name: string) => `Muokkaa tägiä ${name}`,
      save: "Tallenna",
      cancel: "Peruuta",
      delete: "Poista tägi",
      deleteConfirm: (name: string, count: number) =>
        count === 0
          ? `Poistetaanko tägi ”${name}”? Sitä ei ole millään larpilla.`
          : `Poistetaanko tägi ”${name}”? Se poistuu ${count} larpilta. Odottavat muokkaukset, jotka lisäävät sen, ohittavat sen.`,
    },
    attributes: {
      nameFi: { title: "Nimi suomeksi" },
      nameEn: { title: "Nimi englanniksi" },
      slug: {
        title: "Osoite",
        helpText:
          "Pieniä kirjaimia, numeroita ja väliviivoja. Jätä tyhjäksi, niin osoite muodostetaan englanninkielisestä nimestä.",
        lockedHelpText:
          "Tägi on larpeilla, joten sen osoite pysyy ennallaan. Nimeä tägi tarvittaessa uudelleen.",
      },
      descriptionFi: { title: "Kuvaus suomeksi" },
      descriptionEn: { title: "Kuvaus englanniksi" },
      descriptionHelpText:
        "Markdownia. Näytetään tägin sivulla ja tägien valitsimessa.",
    },
    errors: {
      invalid:
        "Tarkista kentät: molemmat nimet ovat pakollisia, ja nimien ja kuvausten pituus on rajattu.",
      invalidSlug:
        "Osoitteessa saa olla vain pieniä kirjaimia, numeroita ja yksittäisiä väliviivoja.",
      slugTaken: "Toisella tägillä on jo tämä osoite.",
      slugLocked: "Tägi on larpeilla, joten sen osoite ei voi enää muuttua.",
      notFound: "Tägiä ei enää ole.",
    },
    field: {
      label: "Tägit",
      helpText:
        "Valitse 3–5 larppia parhaiten kuvaavaa tägiä: teemat, lajityyppi, miljöö.",
      placeholder: "Hae tägejä…",
      noOptions: "Tägiä ei löydy. Tägejä ylläpitävät moderaattorit;",
      suggest: "ehdota uutta",
      larpCount: "{count} larppia",
    },
    moderation: {
      deletedTag: "Poistettu tägi",
    },
    stats: {
      title: "Tägeittäin",
    },
  },
  StatsPage: {
    title: "Tilastoja",
    eyebrow: "Larpit lukuina",
    totals: {
      label: "Yhteensä",
      pages: "Larppia ja tapahtumaa",
      years: (first: number, last: number) => `Vuotta, ${first}–${last}`,
      thisYear: "Larppia tänä vuonna",
      upcoming: "Tulevaa larppia",
    },
    peakYear: (year: string, count: string) =>
      `Eniten larppeja järjestettiin vuonna ${year} (${count} kpl).`,
    larpCount: (count: string) =>
      `${count} ${count === "1" ? "larppi" : "larppia"}`,
    monthSummary: (
      busiest: string,
      busiestCount: string,
      quietest: string,
      quietestCount: string,
    ) =>
      `Vilkkain kuukausi on ${busiest} (${busiestCount} larppia), hiljaisin ${quietest} (${quietestCount}).`,
    weekSummary: (
      busiest: string,
      busiestCount: string,
      quietest: string,
      quietestCount: string,
    ) =>
      `Vilkkain viikko on ${busiest} (${busiestCount}). Hiljaisin viikko on ${quietest} (${quietestCount}).`,
    allMunicipalities: (count: string) => `Kaikki ${count} kuntaa`,
    otherParticipants: "Muut osallistujat",
    openness: {
      title: "Ilmoittautumisen avoimuus",
      notRecorded: "Ei tiedossa",
      unrecordedShare: (share: string) =>
        `${share} larpeista ei ole vielä merkitty avoimuutta.`,
    },
    shape: {
      title: "Larpin muoto",
      oneDay: "kestää yhden päivän",
      weekend: "on koko viikonlopun, pe–su",
      medianPlayerCharacters: (count: string, max: string) =>
        `pelaajahahmoa, mediaani larpeista, joilta tieto löytyy (${count} larppia; suurin ${max})`,
      medianTotalParticipants: (count: string, max: string) =>
        `osallistujaa yhteensä, mediaani larpeista, joilta tieto löytyy (${count} larppia; suurin ${max})`,
      medianSignupWindow: (count: string) =>
        `päivää ilmoittautumisaikaa, mediaani larpeista, joilta molemmat päivät löytyvät (${count} larppia)`,
      medianLeadTime: (count: string) =>
        `päivää ilmoittautumisen alusta larppiin, mediaani (${count} larppia)`,
      description:
        "Jokainen luku lasketaan niistä larpeista, joilta tieto löytyy.",
    },
    message: (
      <>
        <p>
          Tämä sivu sisältää hauskoja ja ehkä hyödyllisiäkin tilastoja
          larppaamisesta Suomessa.
        </p>{" "}
        <p>
          Huomaathan, että kaikkia koskaan pelattuja pelejä ei ole vieläkään
          lisätty Larp.fi:hin, ja todelliset peli- ja osallistujamäärät ovat
          siksi varmasti suurempia.
        </p>{" "}
        <p>
          Ellei toisin mainita, luvuissa ovat mukana vain one-shotit ja
          kampanjapelit. Muut tapahtumat ja perutut larpit eivät ole mukana.
        </p>
      </>
    ),
    filters: {
      since: {
        title: "Ajanjakso",
        short: {
          ALL_TIME: "Kaikki",
          POST_COVID: "2022–",
          LAUNCH: "2026–",
        },
        choices: {
          ALL_TIME: "Aikojen alusta asti",
          POST_COVID: "Koronapandemian jälkeinen aika (2022–)",
          LAUNCH: "Larp.fi:n lanseerauksesta alkaen (2026–)",
        },
        lastTenYears: (first: number) =>
          `Viimeiset 10 kokonaista vuotta ja kuluva vuosi (${first}–)`,
      },
    },
    attributes: {
      count: {
        title: "Lukumäärä",
      },
      total: {
        title: "Yhteensä",
      },
      year: {
        title: "Vuosi",
      },
      month: {
        title: "Kuukausi",
      },
      week: {
        title: "Viikko",
      },
    },
    reports: {
      type: {
        title: "Sivujen määrä tyypeittäin",
        description: <>Kaikki sivut, myös kampanjat ja muut tapahtumat.</>,
      },
      language: {
        title: "Larppien määrä kielittäin",
      },
      year: {
        title: "Larppien määrä vuosittain",
      },
      month: {
        title: "Larppien määrä kuukausittain",
      },
      week: {
        title: "Larppien määrä viikkonumeroittain",
        description: (
          <>
            Viikko on merkitty siihen kuukauteen, johon sen lauantai useimmiten
            osuu.
          </>
        ),
      },
      municipality: {
        title: "Larppien määrä kunnittain",
        attributes: {
          municipalityName: {
            title: "Paikkakunta",
          },
        },
      },
      players: {
        title: "Osallistujien määrä vuosittain",
        description: (
          <>
            Huomaathan, että osallistujamäärätiedot puuttuvat useilta larpeilta,
            joten todelliset osallistujamäärät ovat varmasti suurempia.
          </>
        ),
      },
    },
  },
  CalendarPage: {
    title: "Kalenteri",
    navigation: {
      previousMonth: "Edellinen kuukausi",
      nextMonth: "Seuraava kuukausi",
      goToMonth: "Siirry",
      go: "Siirry",
    },
    weekNumber: "Vk",
    weekNumberTitle: "Viikkonumero",
    today: "Tänään",
    jumpToToday: "Hyppää tähän päivään",
    keyboardShortcuts: {
      title: "Pikanäppäimet:",
      changeMonth: "Vaihda kuukautta",
    },
    monthNames: [
      "Tammikuu",
      "Helmikuu",
      "Maaliskuu",
      "Huhtikuu",
      "Toukokuu",
      "Kesäkuu",
      "Heinäkuu",
      "Elokuu",
      "Syyskuu",
      "Lokakuu",
      "Marraskuu",
      "Joulukuu",
    ],
    weekdaysShort: ["ma", "ti", "ke", "to", "pe", "la", "su"],
    filters: {
      label: "Rajaa kalenteria",
      all: "Kaikki",
      larps: "Larpit",
      campaigns: "Kampanjat",
      events: "Tapahtumat",
      type: "Tyyppi",
      signup: "Ilmo",
      signupOpen: "Auki",
      language: "Kieli",
      languages: {
        fi: "Suomeksi",
        sv: "Ruotsiksi",
        en: "Englanniksi",
      },
    },
    legend: {
      title: "Selitteet",
      signupOpen: "Ilmoittautuminen auki",
      openingSoon: "Ilmoittautuminen aukeaa pian",
      signupOverOrUnknown: "Ilmoittautuminen päättynyt tai ei tiedossa",
      event: "Conit, festivaalit, tapaamiset",
      cancelled: "Peruttu",
    },
    week: (weekNumber: number) => `Viikko ${weekNumber}`,
    noLarps: "Ei larppeja.",
    agendaFooter: "Kuukausinäkymä leveämmillä näytöillä",
    subscribe: {
      title: "Tilaa omaan kalenterisovellukseesi",
      button: "Tilaa",
      urlLabel: "Kalenterin osoite",
      copy: "Kopioi",
      copied: "Kalenterin osoite on kopioitu leikepöydälle.",
      help: "Päivittyy automaattisesti, kun larppeja lisätään. Syöte sisältää aina kaikki larpit yllä olevista rajauksista riippumatta.",
    },
  },
  LoginRequired: {
    eyebrow: "Kirjautuminen",
    title: "Kirjautuminen vaaditaan",
    message: "Sinun on kirjauduttava sisään nähdäksesi tämän sivun.",
    actions: {
      login: "Kirjaudu sisään",
    },
  },
  ModeratorRequired: {
    eyebrow: "Vain moderaattoreille",
    title: "Ei käyttöoikeutta",
    message: "Tämä näkymä edellyttää moderaattorin oikeuksia.",
  },
  AdminRequired: {
    eyebrow: "Vain ylläpitäjille",
    title: "Ei käyttöoikeutta",
    message: "Tämä näkymä edellyttää ylläpitäjän oikeuksia.",
  },
  GmRequired: {
    eyebrow: "Vain pelinjohtajille",
    title: "Ei käyttöoikeutta",
    message:
      "Tämän näkymän näkevät vain larpin pelinjohtajat ja moderaattorit. Jos olet tämän larpin pelinjohtaja, ota ensin sivu hallintaasi.",
  },
  GatePage: {
    backToPage: "Takaisin sivulle",
  },
  NewVersionPage: {
    eyebrow: "Päivitetty",
    title: "Larp.fi-sivustosta on uusi versio",
    lede: "Lataa sivu uudelleen jatkaaksesi. Viimeisimpiä muutoksiasi ei tallennettu.",
    reload: "Lataa sivu uudelleen",
  },
  NotFoundPage: {
    eyebrow: "404",
    title: "Sivua ei löytynyt",
    lede: "Osoitteessa voi olla kirjoitusvirhe, tai sivu on ehkä poistettu.",
    frontPage: "Etusivulle",
  },
  SignInErrorPage: {
    eyebrow: "Kirjautuminen epäonnistui",
    emailNotVerified: {
      title: "Vahvista ensin sähköpostiosoitteesi",
      lede: "Larp.fi yhdistää käyttäjätilisi Kompassi-tunnukseesi sähköpostiosoitteen perusteella, joten osoitteen täytyy olla vahvistettu Kompassissa ennen kuin voit kirjautua sisään. Avaa Kompassin sinulle lähettämä vahvistuslinkki tai pyydä uusi, ja kirjaudu sitten uudelleen.",
    },
    other: {
      title: "Kirjautuminen ei onnistunut",
      lede: "Kirjautumisessa tapahtui virhe. Yritä uudelleen. Jos ongelma toistuu, ota yhteyttä ylläpitoon.",
    },
    verifyInKompassi: "Vahvista sähköposti Kompassissa",
    signInAgain: "Kirjaudu uudelleen",
  },
  Navigation: {
    actions: {
      addLarp: "Lisää larppi",
      search: "Etsi larppeja",
      pages: "Sisältösivut",
      moderate: "Moderoi",
      manageUsers: "Käyttäjät",
      aliases: "Lyhyet osoitteet",
      tags: "Tägit",
      tagLarps: "Tägää larppeja",
    },
  },
  UserMenu: {
    ownLarps: "Omat larpit",
    preferences: "Asetukset",
    signIn: "Kirjaudu sisään",
    signOut: "Kirjaudu ulos",
    usernameMissing: "Kirjautunut sisään",
  },
  Preferences: {
    title: "Asetukset",
    save: "Tallenna",
    attributes: {
      name: {
        label: "Näyttönimi",
        helpText: (
          <>
            Nimesi näytetään muille tässä muodossa. Tällä hetkellä nimesi näkyy
            ainoastaan moderaattoreille. Tulevaisuudessa voimme lisätä
            esimerkiksi mahdollisuuden valita, että sinut näytetään järjestämäsi
            larpin pelinjohtajana.
          </>
        ),
      },
      editFormPreference: {
        label: "Larpin muokkauslomake",
        helpText: (
          <>
            Tiivis lomake mahtuu yhdelle näytölle ja on nopeampi käyttää, kun
            olet tottunut siihen. Täysi lomake opastaa ohjeteksteillä.
          </>
        ),
        choices: {
          FULL: "Täysi lomake",
          COMPACT: "Tiivis lomake",
        },
      },
      email: {
        label: "Sähköpostiosoite",
        helpText: (
          <>
            Sähköpostiosoitteesi yhdistää Kompassi-tilisi Larp.fi-tiliisi. Et
            voi vaihtaa sitä täällä. Jos vaihdat sähköpostiosoitteesi
            Kompassi-profiilissasi, pyydä Larp.fi:n ylläpitäjää yhdistämään
            Larp.fi-tilisi uudelleen Kompassi-tiliisi, jos haluat säilyttää sen.
          </>
        ),
      },
    },
    dangerZone: {
      title: "Vaaravyöhyke",
    },
    accountRemoval: {
      title: "Poista käyttäjätili",
      description: (
        <>
          Poista Larp.fi-tilisi pysyvästi. Luomiasi larppeja ei poisteta. Vain
          Larp.fi-tilisi poistetaan, ei Kompassi-tiliäsi. Jos haluat poistaa
          myös Kompassi-tilisi, ota yhteyttä Kompassin tukeen sähköpostitse
          osoitteella <em>suunnistajat@kompassi.eu</em>. Jos kirjaudut uudelleen
          sisään Kompassi-tililläsi, sinulle luodaan uusi Larp.fi-tili, mutta et
          saa takaisin pelinjohtaja- tai muita rooleja, jotka sinulla oli ennen
          poistoa. Turvallisuussyistä poisto edellyttää vahvistusta
          sähköpostitse.
        </>
      ),
      confirmationMessage:
        "Lähetetäänkö vahvistussähköposti tilin poistamiseksi?",
      emailSent:
        "Lähetimme sinulle sähköpostin, jossa on linkki tilisi poiston vahvistamiseen. Tarkista sähköpostisi.",
    },
  },
  AccountRemovalPage: {
    title: "Käyttäjätilin poisto",
    confirm: {
      title: "Vahvista käyttäjätilin poisto",
      message: (
        <>
          Tämä poistaa Larp.fi-tilisi pysyvästi. Vain Larp.fi-tilisi poistetaan,
          ei Kompassi-tiliäsi. Luomiasi larppeja ei poisteta. Tätä ei voi perua.
        </>
      ),
      submit: "Poista käyttäjätilini",
      confirmationMessage:
        "Poistetaanko Larp.fi-tilisi pysyvästi? Tätä ei voi perua.",
    },
    invalidToken: {
      title: "Linkki on vanhentunut tai virheellinen",
      message: (
        <>
          Tämä tilinpoistolinkki on virheellinen tai vanhentunut. Pyydä tilin
          poistoa uudelleen asetuksistasi, jos haluat yhä poistaa tilisi.
        </>
      ),
    },
  },
  AppBar: {
    mainNavigation: "Päävalikko",
    search: "Hae",
    menu: "Valikko",
    closeMenu: "Sulje valikko",
    accountMenu: "Käyttäjävalikko",
    myLarps: "Omat larpit",
    played: "Pelaamani larpit",
    favourites: "Suosikit",
    pendingEdits: "Odottavat muokkaukseni",
    profile: "Profiili ja näkyvyys",
    editInKompassi: "Muokkaa nimeä tai sähköpostia Kompassissa",
    theme: "Teema",
    themeChoices: { auto: "Auto", night: "Yö", day: "Päivä" },
    language: "Kieli",
    languageAndTheme: "Kieli ja teema",
    administration: "Ylläpito",
    infoMenu: "Larppaaminen?",
  },
  Footer: {
    tags: "Tägit",
    privacyPolicy: "Tietosuojaseloste",
    source: "Lähdekoodi GitHubissa",
    api: "API",
    note: "Joukkoistettu, vapaaehtoisvoimin ylläpidetty.",
  },
  CommandPalette: {
    title: "Haku ja komennot",
    inputLabel: "Hae larppeja tai kirjoita komento",
    placeholder: "Hae larppeja, sivuja ja komentoja…",
    commandsHint: "komennot",
    close: "Peruuta",
    larps: "Larpit",
    pages: "Sivut",
    tags: "Tägit",
    allResults: "Kaikki tulokset haulle ”{query}”",
    thisPage: "Tämä sivu",
    everywhere: "Kaikkialla",
    recent: "Viimeksi katsotut",
    noResults: "Ei osumia.",
    resultCount: "{shown}/{total}",
    footerMove: "liiku",
    footerOpen: "avaa",
    footerNewTab: "uusi välilehti",
    footerTip: "hae nimen tai kuvauksen sanoilla",
    pill: {
      cancelled: "Peruutettu",
      inviteOnly: "Kutsupeli",
      openUntil: "Auki {date} asti",
      openIndefinitely: "Ilmo auki",
      opens: "Avautuu {date}",
      over: "Ilmo ohi",
    },
    commands: {
      headerImage: "Vaihda otsikkokuva",
      addLarp: "Lisää larppi",
      calendar: "Siirry kalenteriin",
      allLarps: "Selaa kaikkia larppeja",
      stats: "Tilastoja",
      allTags: "Selaa kaikkia tägejä",
      themeToNight: "Vaihda tummaan teemaan",
      themeToDay: "Vaihda vaaleaan teemaan",
      switchLanguage: "Switch to English",
      editLarp: "Muokkaa tätä larppia",
      addRelated: "Lisää liittyvä larppi",
      claim: "Ota sivu haltuun pelinjohtajana",
      addToCalendar: "Lisää kalenteriin",
      mergeDuplicate: "Yhdistä tähän larppiin kaksoiskappale",
      copyLink: "Kopioi linkki tähän larppiin",
      share: "Jaa…",
      subscribe: "Tilaa kalenteri",
      jumpToToday: "Siirry tähän päivään",
      copied: "Linkki kopioitu",
    },
    commandSynonyms: {
      "global:allTags": [
        "Tägit",
        "Tunnisteet",
        "Teemat",
        "Lajityypit",
        "Aiheet",
      ],
      "global:addLarp": [
        "Uusi larppi",
        "Luo larppi",
        "Ilmoita larppi",
        "Lisää tapahtuma",
      ],
      "global:calendar": [
        "Kalenteri",
        "Tulevat larpit",
        "Tapahtumakalenteri",
        "Mitä tapahtuu",
      ],
      "global:allLarps": [
        "Larppilista",
        "Kaikki larpit",
        "Arkisto",
        "Menneet larpit",
        "Larpit vuosittain",
      ],
      "global:stats": ["Tilastot", "Luvut", "Kaaviot", "Larppeja vuodessa"],
      "global:theme": [
        "Tumma tila",
        "Vaalea tila",
        "Yötila",
        "Päivätila",
        "Värit",
        "Ulkoasu",
      ],
      "global:language": [
        "Kieli",
        "Vaihda kieltä",
        "Englanti",
        "English",
        "Language",
      ],
      "larp:editLarp": [
        "Muuta larpin tietoja",
        "Päivitä larppi",
        "Korjaa tietoja",
      ],
      "larp:addRelated": [
        "Suhteet muihin larppeihin",
        "Linkitä larppeja",
        "Jatko-osa",
        "Kampanja",
        "Sarja",
        "Uusinta",
      ],
      "larp:copyLink": ["Osoite", "URL", "Pysyvä linkki"],
      "larp:share": ["Lähetä kaverille", "Jaa linkki"],
      "larp:claim": [
        "Olen pelinjohtaja",
        "Pelinjohtaja",
        "Järjestäjä",
        "Ota sivu hallintaan",
      ],
      "larp:headerImage": ["Kansikuva", "Banneri", "Kuva", "Valokuva"],
      "larp:addToCalendar": [
        "iCal",
        "Kalenteritiedosto",
        "Merkitse kalenteriin",
        "Muistutus",
      ],
      "larp:mergeDuplicate": [
        "Kaksoiskappale",
        "Tupla",
        "Yhdistä sivut",
        "Sama larppi kahdesti",
      ],
      "calendar:subscribe": [
        "Kalenterisyöte",
        "iCal",
        "Webcal",
        "Google-kalenteri",
        "Synkronoi kalenteri",
      ],
      "calendar:jumpToToday": ["Tänään", "Tämä kuukausi", "Nyt"],
    },
  },
  HeaderImage: {
    title: "Otsikkokuva",
    ledeLarp:
      "Larpin sivun otsikon taustalla näkyvä kuva. Pelinjohtajat ja moderaattorit voivat vaihtaa sen.",
    ledePage: "Tämän sivun otsikon taustalla näkyvä kuva.",
    fields: {
      file: {
        label: "Kuva",
        help: "JPEG, PNG, WebP tai AVIF, enintään 25 Mt, vähintään 1200 px leveä",
      },
      crop: {
        label: "Rajaus",
        zoom: "Zoomaus",
        dragHint:
          "Valitse raahaamalla, mikä osa kuvasta näkyy. Myös nuolinäppäimet siirtävät kuvaa. Kapeilla näytöillä reunat rajautuvat pois.",
        tooSmall: "Rajaus on {width} px leveä; suositus on vähintään 1200 px",
      },
      photographerCredit: {
        label: "Kuvaaja",
        help: "Näytetään kuvan kulmassa. Pakollinen.",
      },
    },
    actions: {
      choose: "Valitse kuva",
      upload: "Lähetä",
      save: "Tallenna",
      remove: "Poista otsikkokuva",
      removeConfirm: "Poistetaanko otsikkokuva? Kuva poistetaan pysyvästi.",
      replace: "Vaihda kuva",
      cancel: "Peruuta",
      openLightbox: "Näytä koko kuva",
      closeLightbox: "Sulje",
    },
    status: {
      uploading: "Lähetetään… {percent} %",
      processing: "Käsitellään…",
      saved: "Otsikkokuva tallennettu.",
      removed: "Otsikkokuva poistettu.",
    },
    errors: {
      tooLarge: "Tiedosto on yli 25 Mt.",
      tooManyPixels: "Kuvassa on yli 40 megapikseliä.",
      tooSmall: "Kuvan on oltava vähintään 1200 px leveä.",
      unsupported: "Vain JPEG-, PNG-, WebP- ja AVIF-kuvat ovat tuettuja.",
      network: "Lähetys epäonnistui. Tarkista yhteys ja yritä uudelleen.",
      forbidden: "Sinulla ei ole oikeutta muuttaa tätä otsikkokuvaa.",
      disabled: "Otsikkokuvat eivät ole käytössä tällä palvelimella.",
      unknown: "Jokin meni pieleen. Yritä uudelleen.",
    },
    credit: "Kuva: {credit}",
  },
  LanguageSwitcher: {
    supportedLanguages: {
      fi: "suomi",
      en: "englanti",
    },
    // NOTE: value always in target language
    switchTo: {
      fi: "suomeksi",
      en: "In English",
    },
  },
};

export default translations;
