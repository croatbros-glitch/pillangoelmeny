import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LiveButterflySection() {
  return (
    <section className="live-butterfly-section" aria-labelledby="live-butterfly-title">
      <div className="live-butterfly-card">
        <figure className="live-butterfly-figure">
          <img src="/img/elo-pillango.jpg" width="960" height="640" loading="lazy" alt="Élő királylepke egy növényen" />
          <figcaption>
            Illusztráció: <a href="https://commons.wikimedia.org/wiki/File:2012_Photo_Contest_-_Plants_Category_(7943808432).jpg" target="_blank" rel="noopener noreferrer">Anne Chase / Seney Natural History Association</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 2.0</a>; átméretezve.
          </figcaption>
        </figure>
        <div className="live-butterfly-copy">
          <p className="section-label">Másfajta pillangóélmény</p>
          <h2 id="live-butterfly-title">Élő pillangókra gondoltál?</h2>
          <p className="body-copy">Ha nem mechanikus, repülő pillangókat, hanem valódi, élő pillangók ünnepélyes kiengedését keresed, nézd meg az ezzel kapcsolatos lehetőségeket!</p>
          <p className="live-butterfly-note">Ez a Pillangó Élmény mechanikus pillangóprodukcióitól különálló szolgáltatás.</p>
          <Button variant="outline" asChild className="live-butterfly-cta">
            <Link to="/elo-pillango-szolgaltatas">Élő pillangó szolgáltatás megtekintése <ArrowUpRight /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}