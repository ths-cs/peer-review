/* ============================================================
   PEER REVIEW SETTINGS
   Edit this file to change the rubric or the wording students see.
   index.html does not need to change.
   Do not put student names, passwords, or private links in this file:
   it is public on GitHub.
   ============================================================ */
window.PEER_CONFIG = {

  // Shown at the top of the page.
  title: "Peer Review",
  titleEs: "Revisión entre compañeros",
  mark: "T",                 // letter shown in the maroon tile

  // "en" or "es". Students can switch with the buttons.
  defaultLanguage: "en",

  // Show standard codes (like GA2.2) next to each part of the rubric?
  showStandards: false,

  // Put a color square before each part in the comment (blue, green,
  // yellow, red, gray)? Turn off if the squares do not show on your
  // computers.
  colorSquares: true,

  // Show a "hypothetical score" (the average of the ratings, out of 4)?
  // Goes beyond = 4, Meets it = 3, Almost there = 2, Not yet = 1.
  // It is labeled as an estimate, not a grade.
  showHypotheticalScore: true,

  // Parts marked "Not on the board": left out of the average (false),
  // or counted as 0 (true)?
  missingCountsAsZero: false,

  // One entry per project. If you list more than one, students get a menu.
  // Link straight to one with  ?rubric=dwm  and Spanish with  &lang=es
  //
  // Each rubric can be given in either of two ways:
  //   tsv: "..."       paste rows copied from your sheet (or from the
  //                    Feedback Card Builder's "Copy current rubric")
  //   csvUrl: "..."    the "Publish to web, CSV" link of a Google Sheet tab
  // Columns: Label, Standard, Criterion, 4, 3, 2, 1
  // Peer review uses the level 3 wording as "the target". The other
  // levels are optional and show under "See all levels".
  // The Spanish version (tsvEs or csvUrlEs) must list the criteria
  // in the same order as the English one.
  rubrics: [
    {
      id: "dwm",
      name: "Deep Water Magic",
      nameEs: "Deep Water Magic",
      tsv: `Label	Standard	Criterion	4	3	2	1
Deep Water Magic		Research and inspiration		Competitor brand research and a collection of inspiration images are on the board, and they fit this client’s brand.		
	GA2.2	Brand palette and type		Brand colors (#0B131F, #0F2B48, #76BC21, #1F4E79) and a clean sans-serif are used on every piece.		
		Design consistency		The logo, monogram, card, and Instagram posts look like they belong together, with the same style, spacing, and look across every piece.		
		Deliverables complete		Primary logo, monogram, card front and back, and both Instagram sizes are all complete.		
	GA2.2	Instagram ad content		Both Instagram ads (square and Story) have the headline, subhead, and “Shop the Catalog” button.		
		Text readability and hierarchy		Text is easy to read, and the headline, subhead, and button are different sizes so it is clear what to read first.		
	GA2.2	Business card details		The card front has the logo in the center and the tagline at the bottom on a dark background. The card back has the monogram and contact details on the left, and the QR code and handle on the right, on a light background.		`,
      tsvEs: `Label	Standard	Criterion	4	3	2	1
Deep Water Magic		Investigación e inspiración		En el tablero hay una investigación de las marcas de la competencia y una colección de imágenes de inspiración que encajan con la marca de este cliente.		
	GA2.2	Paleta y tipografía de la marca		Se usan los colores de la marca (#0B131F, #0F2B48, #76BC21, #1F4E79) y una tipografía sans-serif limpia en cada pieza.		
		Consistencia del diseño		El logotipo, el monograma, la tarjeta y las publicaciones de Instagram se ven como parte de la misma marca, con el mismo estilo, espaciado y apariencia en todas las piezas.		
		Entregables completos		El logotipo principal, el monograma, el frente y reverso de la tarjeta y los dos tamaños de Instagram están completos.		
	GA2.2	Contenido del anuncio de Instagram		Los dos anuncios de Instagram (cuadrado y Story) tienen el titular, el subtítulo y el botón “Shop the Catalog”.		
		Legibilidad del texto y jerarquía		El texto es fácil de leer, y el titular, el subtítulo y el botón tienen tamaños diferentes, así que está claro qué leer primero.		
	GA2.2	Detalles de la tarjeta de presentación		El frente de la tarjeta tiene el logotipo en el centro y el eslogan abajo, sobre un fondo oscuro. El reverso tiene el monograma y los datos de contacto a la izquierda, y el código QR y el usuario de Instagram a la derecha, sobre un fondo claro.		`
    }
  ]
};
