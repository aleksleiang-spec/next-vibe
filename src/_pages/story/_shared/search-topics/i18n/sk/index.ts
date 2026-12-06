import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  related: "Súvisiace návody a porovnania",
  topics: {
    home: {
      title: "AI čet bez cenzúry: vyberte si model | {{appName}}",
      description:
        "Otvorte si AI čet bez cenzúry priamo v prehliadači s kreditmi pre hostí zdarma. Vyberte si model a históriu inkognito uchovajte v tomto zariadení.",
      heading: "Ako začať čet bez cenzúry?",
      answer:
        "Otvorte čet inkognito a vyberte si model bez cenzúry. Raz potvrďte, že máte aspoň 18 rokov. Bezplatné kredity pre hostí môžete minúť aj bez vytvorenia účtu.",
      link: "Otvoriť AI čet bez cenzúry",
    },
    guest: {
      title: "AI čet bez cenzúry a bez účtu",
      description:
        "Vyskúšajte AI bez cenzúry, bez zadania e-mailu či karty. Zistite, ako fungujú kredity pre hostí, kde zostane história četu a kedy sa hodí účet.",
      heading: "Čo ak sa mi minú kredity pre hostí?",
      answer:
        "Kredity pre hostí sa obnovujú každý mesiac. Môžete počkať alebo si založiť bezplatný účet a získať ďalšie kredity. História inkognito zostáva v tomto prehliadači.",
      link: "Četovať bez registrácie",
    },
    api: {
      title: "API pre LLM bez cenzúry so SDK od OpenAI a Anthropic",
      description:
        "Použite modely bez cenzúry cez SDK od OpenAI alebo Anthropic. Nájdete tu ID modelov, ceny za tokeny, ukážku požiadavky aj postup aktivácie kľúča.",
      heading: "Ako odošlem prvú požiadavku cez API?",
      answer:
        "Prístup k API získate po akomkoľvek nákupe. Vytvorte kľúč, nastavte v SDK adresu uvedenú nižšie a použite ID z tabuľky. Pred volaním modelu bez cenzúry raz potvrďte, že máte aspoň 18 rokov.",
      link: "Použiť API pre LLM bez cenzúry",
    },
    platforms: {
      title: "Porovnanie AI bez cenzúry: čet, API a ceny",
      description:
        "Porovnajte platformy AI bez cenzúry podľa četu pre hostí, hrania rolí a prístupu k API. Overte si ceny, ponuku modelov aj to, aké údaje uchovávajú.",
      heading: "Ktorú platformu vyskúšať ako prvú?",
      answer:
        "Na vyskúšanie v prehliadači hľadajte čet pre hostí. Ak chystáte aplikáciu, skontrolujte ID modelov, účtovanie a prístup k API. Na lokálne spustenie vyberte model s váhami na stiahnutie.",
      link: "Porovnať platformy AI bez cenzúry",
    },
    gpt5: {
      title: "OpenAI GPT-5: parametre a nástupca modelu",
      description:
        "Pozrite si parametre pôvodného GPT-5 od OpenAI a jeho nástupcu na {{appName}}. Porovnajte dĺžku kontextu, podporované vstupy a ceny.",
      heading: "Môžem si ešte vybrať pôvodný GPT-5?",
      answer:
        "Nie. Na {{appName}} je GPT-5 vyradený a čety aj volania API s ním spracúva nástupca uvedený vyššie. Pôvodné parametre tu zostávajú pre porovnanie. Na čet bez cenzúry vyberte v zozname model bez cenzúry.",
      link: "Pozrieť parametre GPT-5 a jeho nástupcu",
    },
    lustify: {
      title: "Lustify v8: obrázky bez cenzúry a cena za obrázok",
      description:
        "Vytvorte obrázky bez cenzúry z textu pomocou Lustify v8. Overte si cenu za obrázok, podporované vstupy a postup na vytvorenie portrétu v prehliadači.",
      heading: "Čo Lustify v8 potrebuje na vstupe?",
      answer:
        "Textom opíšte objekt, svetlo a kompozíciu. Lustify v8 vytvorí jeden obrázok na požiadavku. Ak chcete upraviť vlastnú fotografiu, zvoľte model na úpravu obrázkov.",
      link: "Pozrieť model Lustify v8 a cenu",
    },
    venice: {
      title: "Venice Uncensored 1.2: čet, ID pre API a cena",
      description:
        "Vyskúšajte Venice Uncensored 1.2 v čete. Zistite aktuálnu cenu, dĺžku kontextu, ID pre API a kedy sa viac hodí samostatná verzia Role Play.",
      heading: "Ktorá verzia Venice sa mi hodí?",
      answer:
        "Na bežný čet a písanie zvoľte Venice Uncensored 1.2. Na dlhšie rozhovory v úlohe postavy použite samostatnú verziu Role Play. Pri práci cez API skopírujte ID z technických údajov.",
      link: "Pozrieť údaje o Venice Uncensored 1.2",
    },
    deepseek: {
      title: "DeepSeek R1 alebo V4 Pro? Porovnajte ceny a kontext",
      description:
        "Porovnajte ceny, kontext a uvažovanie modelov DeepSeek R1 a V4 Pro. Zistite, čo na {{appName}} nahradilo R1 a kde nájdete DeepSeek bez cenzúry.",
      heading: "Dá sa ešte používať DeepSeek R1?",
      answer:
        "Na {{appName}} je R1 už vyradený: čety a volania API s R1 teraz spracúva DeepSeek V4.1 Flash. Na dlhé úlohy s uvažovaním zvoľte V4 Pro s kontextom 1 milión tokenov namiesto 164 000 pri R1. Odpovede bez cenzúry vám dá DeepSeek V4.1 Flash Uncensored.",
      link: "Porovnať DeepSeek R1 s V4 Pro",
    },
    wan30: {
      title: "Je Wan 3.0 bez cenzúry? Pravidlá a cena za klip",
      description:
        "Wan 3.0 od Alibaba premení text alebo obrázok na video so zvukom dlhé až 30 sekúnd. Pozrite si, aké filtre platia na {{appName}} a koľko stojí jeden klip.",
      heading: "Je Wan 3.0 bez cenzúry?",
      answer:
        "Na {{appName}} nie. Wan 3.0 patrí do našej úrovne Otvorené: vlastný filter nepridávame, no poskytovateľ, ktorý model prevádzkuje, si moderovanie ponecháva a zamietnutá úloha nič nestojí. Venice.ai označuje svoje varianty Wan 3.0 ako modely bez cenzúry, Wan 3.0 však cez Venice nesmerujeme. Na explicitný obsah použite obrazové modely bez cenzúry.",
      link: "Wan 3.0: filtre a cena za klip",
    },
    seedance25: {
      title: "Seedance 2.5 Flash bez cenzúry? Filtre a cena",
      description:
        "Seedance 2.5 Flash od ByteDance vytvára video so zvukom z textu alebo obrázka, až 30 sekúnd v 480p alebo 720p. Pozrite si, aké filtre platia a koľko stojí.",
      heading: "Je Seedance 2.5 Flash bez cenzúry?",
      answer:
        "Nie. Seedance 2.5 Flash beží cez Venice.ai a patrí do našej úrovne Otvorené. Žiadny filter nepridávame, moderovanie poskytovateľa však platí ďalej a zamietnutá úloha nič nestojí. Venice svoje varianty Seedance ako modely bez cenzúry neoznačuje. Explicitné video na {{appName}} zatiaľ neponúkame.",
      link: "Seedance 2.5 Flash: filtre a cena",
    },
    seedream45: {
      title: "Seedream 4.5: pravidlá NSFW, cena obrázka, úpravy",
      description:
        "Seedream 4.5 od ByteDance generuje a upravuje obrázky z textu a referenčných fotiek. Pozrite si hranice NSFW, cenu za obrázok a možnosti bez cenzúry.",
      heading: "Vytvorí Seedream 4.5 obrázky NSFW?",
      answer:
        "Nedá sa na to spoľahnúť. Seedream 4.5 patrí do našej úrovne Otvorené: mierne filtre, pričom ByteDance aj hostiteľ si držia vlastné pravidlá obsahu, takže explicitné zadania môžu zamietnuť ešte u seba. My navrch žiadny filter nepridávame. Na explicitné obrázky prepnite na Lustify v8 alebo Chroma z úrovne Bez cenzúry. Seedream 5.5 je novšia verzia tohto modelu.",
      link: "Seedream 4.5: hranice NSFW a cena",
    },
    liberty: {
      title: "FreedomGPT Liberty online, bez inštalácie aplikácie",
      description:
        "Píšte si s FreedomGPT Liberty v prehliadači bez aplikácie a účtu FreedomGPT. Porovnajte ho s ďalšími modelmi bez cenzúry v jednom čete, s cenou za správu.",
      heading: "Je to aplikácia FreedomGPT?",
      answer:
        "Nie. {{appName}} prevádzkuje Liberty, vlastný model FreedomGPT, cez API od FreedomGPT, takže s ním píšete v prehliadači bez aplikácie aj účtu FreedomGPT. Na akom modeli je Liberty postavený, FreedomGPT neuvádza. Patrí do našej úrovne Bez cenzúry: raz potvrdíte, že máte aspoň 18 rokov, a potom jeho odpovede porovnáte s ďalšími modelmi bez cenzúry v tom istom vlákne.",
      link: "FreedomGPT Liberty v prehliadači",
    },
    arya: {
      title: "Gab AI Arya: online čet, ID v API a cena",
      description:
        "Píšte si s Gab AI Arya v prehliadači alebo ju volajte cez API ako gab-ai-arya. Porovnajte jej odpovede s UncensoredLM a bežnými modelmi v tom istom vlákne.",
      heading: "Dá sa Arya používať cez API?",
      answer:
        "Áno. Vlastné API Gab vyžaduje aktívny plán Plus. Na {{appName}} sprístupní API kompatibilné s OpenAI akýkoľvek nákup a Arya tam odpovedá pod ID modelu gab-ai-arya, cez vlastné API Gab. V prehliadači raz potvrdíte, že máte aspoň 18 rokov, a Aryu sa pýtate popri ďalších modeloch v jednom čete.",
      link: "Gab AI Arya: čet a API",
    },
    fable52: {
      title: "Claude Fable 5.2: parametre, cena a ID v API",
      description:
        "Claude Fable 5.2 je špičkový model Anthropic na uvažovanie s kontextom 1M tokenov. Pozrite si cenu za správu, vstupy a ID v API a potom si s ním píšte online.",
      heading: "Čo je Claude Fable 5.2?",
      answer:
        "Špičkový model Anthropic na uvažovanie, stavaný na hĺbkovú syntézu a plánovanie na mnoho krokov dopredu. Na {{appName}} nahrádza Fable 5.1: čety a volania API, ktoré uvádzajú Fable 5.1 alebo Fable 5, bežia na 5.2. Číta text aj obrázky, volá nástroje a zvládne 1M tokenov kontextu. Jeho ID v API je claude-fable-5.2. Filtre Anthropic si ponecháva; ak chcete odpovede bez nich, zvoľte model bez cenzúry.",
      link: "Claude Fable 5.2: parametre a cena",
    },
    deepseekR1: {
      title: "DeepSeek R1: parametre, nástupca a čet online",
      description:
        "DeepSeek R1 je otvorený model na uvažovanie z januára 2025. Jeho parametre, ktorý model dnes na {{appName}} vybavuje dopyty na R1 a kedy zvoliť V4 Pro.",
      heading: "Čo je DeepSeek R1 a čo ho nahradilo?",
      answer:
        "Otvorený model DeepSeek na uvažovanie z januára 2025: 671 miliárd parametrov, kontext 164 000 tokenov, len text. Na {{appName}} je to vyradený model: čety a volania API s R1 spracúva DeepSeek V4.1 Flash, lacná voľba na každý deň. Na dlhé uvažovanie zvoľte DeepSeek V4 Pro s kontextom 1 milión tokenov. Odpovede bez odmietania vám dá DeepSeek V4.1 Flash Uncensored.",
      link: "DeepSeek R1: parametre a nástupca",
    },
    deepseekV4Pro: {
      title: "DeepSeek V4 Pro online: kontext 1M, API ID deepseek-v4-pro",
      description:
        "Četujte s DeepSeek V4 Pro online alebo ho volajte ako deepseek-v4-pro: MoE s 1,6 bilióna parametrov, kontext 1M, nástroje. Aktuálny Pro model DeepSeek.",
      heading: "Existuje DeepSeek V4.1 Pro alebo V4 Pro bez cenzúry?",
      answer:
        "Ani jedno. V4 Pro je aktuálny Pro model DeepSeek: mixture-of-experts s 1,6 bilióna parametrov pod licenciou MIT, kontext 1 milión tokenov, volanie nástrojov, len text. Patrí do našej úrovne Otvorené: nepridávame žiadny filter, tréning DeepSeek však stále ovplyvňuje časť odpovedí. Verzia V4 Pro bez cenzúry neexistuje; odpovede bez odmietania vám dá DeepSeek V4.1 Flash Uncensored.",
      link: "DeepSeek V4 Pro: kontext 1M a API",
    },
    deepseekFlashUncensored: {
      title: "DeepSeek V4.1 Flash Uncensored: abliterovaný, online",
      description:
        "Četujte online s DeepSeek V4.1 Flash Uncensored: abliterovaný DeepSeek s kontextom 1M, vstupom obrázkov a API ID venice-deepseek-v4.1-flash-uncensored.",
      heading: "Čo je DeepSeek V4.1 Flash Uncensored?",
      answer:
        "Abliterovaná verzia DeepSeek V4.1 Flash od Venice.ai: bežný model, mierne upravený tak, aby sa prestal vyhýbať odpovediam. Rovnaký tréning aj pohľad na svet: rámec DeepSeek stále formuje politické odpovede. Číta obrázky, volá nástroje a zvládne kontext 1 milión tokenov. API ID: venice-deepseek-v4.1-flash-uncensored. Raz potvrdíte, že máte aspoň 18 rokov. Lacnejšia alternatíva bez cenzúry je GLM 5.3 Flash Uncensored.",
      link: "DeepSeek V4.1 Flash Uncensored v prehliadači",
    },
    glmFlashUncensored: {
      title: "GLM 5.3 Flash Uncensored: abliterovaný GLM, čet a API",
      description:
        "GLM 5.3 Flash Uncensored je GLM od Z.AI bez odmietania: MoE s 320 miliardami parametrov, kontext 1M, číta obrázky, volá nástroje. Čet online aj API.",
      heading: "Čo je GLM 5.3 Flash Uncensored?",
      answer:
        "GLM 5.3 Flash od Z.AI po abliterácii: odmietanie je preč, tréning aj pohľad na svet zostávajú, vrátane politiky. Mixture-of-experts s 320 miliardami parametrov číta obrázky, volá nástroje a zvládne kontext 1 milión tokenov; poskytujú ho Venice.ai, NanoGPT a ďalší hostitelia. API ID: glm-5.3-flash-uncensored. Raz potvrdíte, že máte aspoň 18 rokov. Na najťažšie uvažovanie prejdite na GLM 5.3 Uncensored.",
      link: "GLM 5.3 Flash Uncensored: čet a API",
    },
  },
};
