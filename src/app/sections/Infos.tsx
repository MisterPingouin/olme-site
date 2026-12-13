import { INFOS } from "../data/content";
import Footer from "../components/Footer";

export default function Infos() {
  return (
    <>
    <section
      id="infos"
      aria-labelledby="infos-title"
      className="anchor bg-[#41BEDF] text-o-green overflow-x-hidden"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 py-16">
        <h2
          id="infos-title"
          className="font-b leading-[1.1] break-words text-[clamp(40px,10vw,90px)]"
        >
          {INFOS.heading}
        </h2>

        {/* Règle pointillée sous le titre */}
        {/* <hr className="mt-6 border-0 border-b-2 border-dotted border-o-green/60" /> */}
<div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-o-green/90">                 <div className="flex-1 min-w-0">
            <div className="font-b mb-1">Réservation</div>
            <p className="break-words">{INFOS.reservation}</p>
          </div>
          <div className="flex-1 min-w-0 mt-8 md:mt-0">
            <div className="font-b mb-1">Groupes & privatisation</div>
            <p className="break-words">{INFOS.groups}</p>
          </div>
          <div className="flex-1 min-w-0 mt-8 md:mt-0">
  <div className="font-b mb-1">Ateliers cocktails</div>
  <p className="break-words">
    Chez Olmé, viens te glisser dans la peau d’un·e barman.maid le temps
    de 2 heures ! Au programme : quelques tours de shaker, nos astuces
    de mixologie et plein de tips à repartir avec. Un atelier animé par
    la dream team Lilya & Anthony, tous les samedis. Pour réserver ou en
    savoir plus, écris-nous à{" "}
    <a
      href="mailto:contact@olmebar.com?subject=Atelier%20cocktails"
      className="underline underline-offset-4 decoration-o-green/40 hover:decoration-o-green"
    >
      contact@olmebar.com
    </a>.
  </p>
</div>
          <div className="flex-1 min-w-0 mt-8 md:mt-0">
            <div className="font-b mb-1">Terrasses</div>
            <p className="break-words">{INFOS.terraces}</p>
          </div>
        </div>
        {/* 3 blocs : Adresse | Ouverture | Contact */}
        <div className="mt-8 md:flex md:gap-10">
          {/* Adresse */}
          <div className="lg:hidden flex-1 min-w-0 pt-4 border-t-2 border-dotted border-o-green/50">
            <div className="font-b text-24 mb-2">Adresse</div>
            <div className="space-y-1">
              {INFOS.address.map((l) => (
                <div key={l} className="break-words">
                  {l}
                </div>
              ))}
            </div>
          </div>

          {/* Ouverture */}
          <div className="lg:hidden flex-1 min-w-0 pt-4 mt-8 md:mt-0 border-t-2 border-dotted border-o-green/50">
            <div className="font-b text-24 mb-2">Ouverture</div>
            <div className="space-y-1">
              {INFOS.opening.map((l) => (
                <div key={l} className="break-words">
                  {l}
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="hidden flex-1 min-w-0 pt-4 mt-8 md:mt-0 border-t-2 border-dotted border-o-green/50">
            <div className="font-b text-24 mb-2">Contact</div>
            <div className="space-y-1">
              {INFOS.contact.map((l) => (
                <div key={l} className="break-words">
                  {l}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bas de page : deux encarts */}
      </div>
    </section>
 <div className="lg:hidden">
    <Footer /></div></>
  );
}
