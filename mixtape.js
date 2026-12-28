const categories = {
  annual: {
    label: 'Full annual cycle',
    hub: ['FULL ANNUAL', 'CYCLE'],
    center: { x: 260, y: 190 }
  },
  methods: {
    label: 'Methods & monitoring',
    hub: ['METHODS &', 'MONITORING'],
    center: { x: 820, y: 190 }
  },
  drivers: {
    label: 'Population drivers',
    hub: ['POPULATION', 'DRIVERS'],
    center: { x: 260, y: 540 }
  },
  mortality: {
    label: 'Mortality & case studies',
    hub: ['MORTALITY &', 'CASE STUDIES'],
    center: { x: 820, y: 540 }
  }
};

const papers = [
  {
    id: 'p01', category: 'methods',
    title: 'The utility of mortality hazard rates in population analyses',
    citation: 'Ergon, T., Borgan, Ø., Nater, C. R., & Vindenes, Y. (2018). The utility of mortality hazard rates in population analyses. Methods in Ecology and Evolution, 9(10), 2046–2056.',
    summary: 'The paper argues that focusing on mortality hazard rates can improve ecological inference, including when population models use discrete time steps.',
    note: 'The sheet highlights hazard rates as a compelling way to think about increasingly continuous survival data.'
  },
  {
    id: 'p02', category: 'methods',
    title: 'An ecologist’s introduction to continuous-time multi-state models for capture–recapture data',
    citation: 'Rushing, C. S. (2023). An ecologist’s introduction to continuous-time multi-state models for capture–recapture data. Journal of Animal Ecology, 92(4), 936–944.',
    summary: 'A practical introduction to modeling continuous-time, multi-state capture–recapture data.',
    note: 'The sheet connects this accessible guide to bringing hazard-based approaches into broader use, including Motus applications.'
  },
  {
    id: 'p03', category: 'annual',
    title: 'Variation in survivorship of a migratory songbird throughout its annual cycle',
    citation: 'Sillett, T. S., & Holmes, R. T. (2002). Variation in survivorship of a migratory songbird throughout its annual cycle. Journal of Animal Ecology, 71(2), 296–308.',
    summary: 'Long-term capture–recapture data from breeding grounds in New Hampshire and winter quarters in Jamaica are used to compare seasonal and annual survival in the Black-throated Blue Warbler.',
    note: 'The sheet points to its full-annual-cycle perspective and comparison of migration with stationary periods.'
  },
  {
    id: 'p04', category: 'annual',
    title: 'Migratory birds with delayed spring departure migrate faster but pay the costs',
    citation: 'Dossman, B. C., Rodewald, A. D., Studds, C. E., & Marra, P. P. (2023). Migratory birds with delayed spring departure migrate faster but pay the costs.',
    summary: 'Tests whether American Redstarts can compensate for delayed spring departure by changing migration behavior, and examines the consequences for apparent annual survival.',
    note: 'The sheet highlights the link between tracking migration behavior and its possible demographic costs.'
  },
  {
    id: 'p05', category: 'drivers',
    title: 'Unraveling demographic patterns in tropical birds across an elevational gradient',
    citation: 'Neate-Clegg, M. H., Saracco, J. F., Rodríguez-Vásquez, F., & Jones, S. E. (2025). Unraveling demographic patterns in tropical birds across an elevational gradient. Ornithological Applications, 127(1), duae063.',
    summary: 'Bayesian multi-species capture–mark–recapture models estimate apparent survival, recruitment, and population growth for 17 cloud-forest bird species over a 12-year elevational gradient in Honduras.',
    note: 'The sheet values the combination of analytical advances with an ecological question about elevation and population growth.'
  },
  {
    id: 'p06', category: 'drivers',
    title: 'Female North American passerine birds have lower apparent survival than males',
    citation: 'Wu, J. X., Saracco, J. F., Neate-Clegg, M. H., & Tingley, M. W. (2026). Female North American passerine birds have lower apparent survival than males. Proceedings of the Royal Society B: Biological Sciences, 293(2075).',
    summary: 'A large-scale analysis of sex-specific apparent survival in 92 North American bird species using capture–mark–recapture data.',
    note: 'The sheet emphasizes the importance of accounting for sex and the value of long-running monitoring data.'
  },
  {
    id: 'p07', category: 'annual',
    title: 'Migration mortality in birds',
    citation: 'Newton, I. (2024). Migration mortality in birds. Ibis. ibi.13316. https://doi.org/10.1111/ibi.13316.',
    summary: 'A review of available evidence on mortality during bird migration.',
    note: 'The sheet describes this as a clear, wide-ranging synthesis of migration mortality.',
    url: 'https://doi.org/10.1111/ibi.13316'
  },
  {
    id: 'p08', category: 'annual',
    title: 'Non-breeding conditions induce carry-over effects on survival of migratory birds',
    citation: 'Cooper, N. W., Yanco, S. W., Rushing, C. S., Sillett, T. S., & Marra, P. P. (2024). Non-breeding conditions induce carry-over effects on survival of migratory birds. Current Biology, 34, e1–e3. https://doi.org/10.1016/j.cub.2024.09.015.',
    summary: 'The sheet notes evidence for survival carry-over effects from non-breeding conditions, using two techniques across two species.',
    note: 'It offers a way to think about conditions in one season having consequences for survival later in the annual cycle.',
    url: 'https://doi.org/10.1016/j.cub.2024.09.015'
  },
  {
    id: 'p09', category: 'mortality',
    title: 'Sources of variation in the nesting success of understory tropical birds',
    citation: 'Brawn, J. D., Angehr, G., Davros, N., Robinson, W. D., Styrsky, J. N., & Tarwater, C. E. (2011). Sources of variation in the nesting success of understory tropical birds. Journal of Avian Biology, 42, 61–68. https://doi.org/10.1111/j.1600-048X.2010.04897.x.',
    summary: 'Analysis of 1,400 nests from 18 tropical bird species found nest type and nesting stage to be important sources of variation in daily nest survival.',
    note: 'The sheet highlights the sample size and the challenge of studying nest survival in tropical species.',
    url: 'https://doi.org/10.1111/j.1600-048X.2010.04897.x'
  },
  {
    id: 'p10', category: 'annual',
    title: 'Spatial and temporal drivers of avian population dynamics across the annual cycle',
    citation: 'Rushing, C. S., et al. (2017). Spatial and temporal drivers of avian population dynamics across the annual cycle. Ecology, 98(11), 2837–2850.',
    summary: 'An integrated full-annual-cycle population model estimates seasonal survival rates in Wood Thrush.',
    note: 'The sheet points to its treatment of latent migration survival and the contribution of vital rates to population growth.'
  },
  {
    id: 'p11', category: 'drivers',
    title: 'Fecundity-survival trade-offs and parental risk-taking in birds',
    citation: 'Ghalambor, C. K., & Martin, T. E. (2001). Fecundity-survival trade-offs and parental risk-taking in birds. Science, 292(5516), 494–497.',
    summary: 'Describes and tests a life-history trade-off between adult survival and fecundity in birds across North and South America.',
    note: 'The sheet connects life-history trade-offs to broad geographic patterns in survival.'
  },
  {
    id: 'p12', category: 'drivers',
    title: 'Population dynamics of large herbivores: variable recruitment with constant adult survival',
    citation: 'Gaillard, J.-M., Festa-Bianchet, M., & Yoccoz, N. G. (1998). Population dynamics of large herbivores: variable recruitment with constant adult survival. Trends in Ecology & Evolution, 13(2), 58–63.',
    summary: 'Examines the relative importance of constant adult survival and variable recruitment, including juvenile survival, in ungulate population dynamics.',
    note: 'A cross-taxon perspective on how survival and recruitment contribute to population change.'
  },
  {
    id: 'p13', category: 'methods',
    title: 'A quantitative analysis to detect mass mortality events (wrecks) in Procellariiformes',
    citation: 'Baes, L., Ewbank, A. C., Chupil, H., & Reigada, C. (2026). A quantitative analysis to detect mass mortality events (wrecks) in Procellariiformes. Journal of Applied Ecology, 63(7), e70501.',
    summary: 'Combines seasonal-trend decomposition, changepoint analysis, and kernel density estimation to detect and describe seabird mass-mortality events from stranding records.',
    note: 'The sheet notes the opportunity to combine stranding and movement data, as well as the need to consider uncertainty and autocorrelation.'
  },
  {
    id: 'p14', category: 'mortality',
    title: 'More than mortality: Consequences of human activity on migrating birds extend beyond direct mortality',
    citation: 'Nemes, C. E., Cabrera-Cruz, S. A., Anderson, M. J., DeGroote, L. W., DeSimone, J. G., Massa, M. L., & Cohen, E. B. (2023). More than mortality: Consequences of human activity on migrating birds extend beyond direct mortality. Ornithological Applications, 125(3), duad020.',
    summary: 'A synthesis arguing that human activity can affect migratory birds through nonlethal as well as direct mortality effects.',
    note: 'The sheet recommends it as a broad framing of how human pressures can affect more than survival alone.'
  },
  {
    id: 'p15', category: 'mortality',
    title: 'Map of death: spatially explicit mortality of the grey wolf',
    citation: 'Milleret, C., Dupont, P., Dey, S., Brøseth, H., Kindberg, J., Turek, D., de Valpine, P., Åkesson, M., Wabakken, P., Zimmermann, B., & Bischof, R. (2025). Map of death: spatially explicit mortality of the grey wolf. Proceedings B, 292(2053), p. 20250948.',
    summary: 'Combines genetic samples, dead recoveries, and parentage data in a spatial capture–recapture model to estimate when, where, and why wolves die.',
    note: 'The sheet highlights spatial patterns in mortality risk and possible links to wildlife policy.'
  },
  {
    id: 'p16', category: 'annual',
    title: 'Seasonal abundance and survival of North America’s migratory avifauna determined by weather radar',
    citation: 'Dokter, A. M., Farnsworth, A., Fink, D., Ruiz-Gutierrez, V., Hochachka, W. M., La Sorte, F. A., Robinson, O. J., Rosenberg, K. V., & Kelling, S. (2018). Seasonal abundance and survival of North America’s migratory avifauna determined by weather radar. Nature Ecology & Evolution, 2, 1603–1609.',
    summary: 'Uses weather-radar estimates of bird biomass across northern and southern migration transects to compare seasonal abundance and infer broad-scale patterns.',
    note: 'The sheet highlights radar as an unusual way to study migration and population-level survival patterns.'
  },
  {
    id: 'p17', category: 'mortality',
    title: 'Sea otter population collapse in southwest Alaska: assessing ecological covariates, consequences, and causal factors',
    citation: 'Tinker, M. T., Bodkin, J. L., Bowen, L., Ballachey, B., Bentall, G., Burdin, A., Coletti, H., Esslinger, G., Hatfield, B. B., Kenner, M. C., & Kloecker, G. (2021). Sea otter population collapse in southwest Alaska: assessing ecological covariates, consequences, and causal factors. Ecological Monographs, 91(4), e01472.',
    summary: 'Evaluates competing explanations for a sea otter population decline using multiple data sources and a probabilistic synthesis of evidence.',
    note: 'The sheet describes it as a compelling ecological investigation with implications for conservation and management.'
  },
  {
    id: 'p18', category: 'annual',
    title: 'When and where does mortality occur in migratory birds? Direct evidence from long-term satellite tracking of raptors',
    citation: 'Klaassen, R. H. G., Hake, M., Strandberg, R., Koks, B. J., Trierweiler, C., Exo, K.-M., Bairlein, F., & Alerstam, T. (2014). When and where does mortality occur in migratory birds? Direct evidence from long-term satellite tracking of raptors. Journal of Animal Ecology, 83, 176–184.',
    summary: 'Satellite tracking and field observations are used to study seasonal and geographic patterns of mortality in three raptor species.',
    note: 'The sheet highlights the unusual direct view of mortality across the annual cycle, along with the challenge of distinguishing death from tag failure.'
  },
  {
    id: 'p19', category: 'mortality',
    title: 'Boom-bust cycles in gray whales associated with dynamic and changing Arctic conditions',
    citation: 'Stewart, J. D., Joyce, T. W., Durban, J. W., Calambokidis, J., Fauquier, D., Fearnbach, H., Grebmeier, J. M., Lynn, M., Manizza, M., Perryman, W. L., & Tinker, M. T. (2023). Boom-bust cycles in gray whales associated with dynamic and changing Arctic conditions. Science, 382(6667), 207–211.',
    summary: 'Combines multiple data sources to evaluate explanations for gray whale mortality events and the relationship between Arctic conditions and prey availability.',
    note: 'The sheet sees this as a rare full-annual-cycle perspective in cetaceans and an example of conditions in one season affecting population dynamics.'
  },
  {
    id: 'p20', category: 'methods',
    title: 'An experimental study of habitat selection by birds in a coffee plantation',
    citation: 'Cruz-Angon, A., Sillett, T. S., & Greenberg, R. (2008). An experimental study of habitat selection by birds in a coffee plantation. Ecology, 89, 921–927. https://doi.org/10.1890/07-0164.1.',
    summary: 'Multistate capture–recapture models test how experimental epiphyte removal affects monthly movement and survival probabilities of two resident bird species in a Mexican shade coffee plantation.',
    note: 'The sheet highlights systematic resighting of marked birds as a way to test habitat-selection hypotheses.',
    url: 'https://doi.org/10.1890/07-0164.1'
  },
  {
    id: 'p21', category: 'drivers',
    title: 'Climate, demography and lek stability in an Amazonian bird',
    citation: 'Ryder, T. B., & Sillett, T. S. (2016). Climate, demography and lek stability in an Amazonian bird. Proceedings of the Royal Society B: Biological Sciences, 283, 20152314. https://doi.org/10.1098/rspb.2015.2314.',
    summary: 'Multistate capture–recapture models examine how male survival and recruitment vary with age, social status, and El Niño–Southern Oscillation phase in the Wire-tailed Manakin.',
    note: 'The sheet connects climate and demography to social structure and mating-system stability.',
    url: 'https://doi.org/10.1098/rspb.2015.2314'
  },
  {
    id: 'p22', category: 'drivers',
    title: 'Emperor penguins and climate change',
    citation: 'Barbraud, C., & Weimerskirch, H. (2001). Emperor penguins and climate change. Nature, 411(6834), 183–186.',
    summary: 'Combines a long-term colony record, adult survival estimates, sea-ice data, and ocean temperatures to investigate a substantial population decline.',
    note: 'The sheet notes evidence linking lower adult survival with warmer foraging waters and reduced sea ice.'
  },
  {
    id: 'p23', category: 'methods',
    title: 'Assessing Landbird Monitoring Programs and Demographic Causes of Population Trends',
    citation: 'Saracco, J. F., Desante, D. F., & Kaschube, D. R. (2008). Assessing landbird monitoring programs and demographic causes of population trends. The Journal of Wildlife Management, 72(8), 1665–1673.',
    summary: 'Compares population trends from BBS and MAPS for 36 species and examines how MAPS data contribute to regional Yellow Warbler trends.',
    note: 'The sheet emphasizes that abundance trends alone can miss whether change reflects survival or recruitment.'
  },
  {
    id: 'p24', category: 'methods',
    title: 'Estimation of Demographic Parameters from Live-Encounter Data: a Summary Review',
    citation: 'Sandercock, B. K. (2006). Estimation of demographic parameters from live-encounter data: a summary review. The Journal of Wildlife Management, 70(6), 1504–1520.',
    summary: 'A review of demographic inference from live-encounter data, including the distinction between apparent survival and encounter probability.',
    note: 'The sheet calls out a core interpretation issue: permanent emigration can look like mortality in a study area.'
  }
];

const network = document.querySelector('#paper-network');
const library = document.querySelector('#paper-library');
const categoryOrder = Object.keys(categories);
const svgNamespace = 'http://www.w3.org/2000/svg';

function makeSvgElement(tag, attributes = {}) {
  const element = document.createElementNS(svgNamespace, tag);
  Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
  return element;
}

function selectPaper(paper) {
  const paperNumber = String(papers.indexOf(paper) + 1).padStart(2, '0');
  document.querySelector('#detail-category').textContent = `${categories[paper.category].label} · Paper ${paperNumber}`;
  document.querySelector('#detail-title').textContent = paper.title;
  document.querySelector('#detail-citation').textContent = paper.citation;
  document.querySelector('#detail-summary').textContent = paper.summary;
  document.querySelector('#detail-note').textContent = paper.note;

  document.querySelectorAll('[data-paper-id]').forEach((item) => {
    const selected = item.dataset.paperId === paper.id;
    item.classList.toggle('is-selected', selected);
    if (item.hasAttribute('aria-pressed')) item.setAttribute('aria-pressed', String(selected));
  });

  const link = document.querySelector('#detail-link');
  if (paper.url) {
    link.href = paper.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.removeAttribute('aria-disabled');
    link.textContent = 'Open DOI link ↗';
  } else {
    link.removeAttribute('href');
    link.removeAttribute('target');
    link.removeAttribute('rel');
    link.setAttribute('aria-disabled', 'true');
    link.textContent = 'No DOI link in source sheet';
  }
}

function addPaperNode(layer, paper, index, position) {
  const node = makeSvgElement('g', {
    class: 'paper-node',
    transform: `translate(${position.x} ${position.y})`,
    tabindex: '0',
    role: 'button',
    'aria-pressed': 'false',
    'aria-label': `Paper ${String(index + 1).padStart(2, '0')}: ${paper.title}`,
    'data-paper-id': paper.id
  });
  const title = makeSvgElement('title');
  title.textContent = paper.title;
  node.append(title);
  node.append(makeSvgElement('circle', { class: `node-circle ${paper.category}`, r: '25' }));
  const number = makeSvgElement('text', { class: 'node-number', y: '4' });
  number.textContent = String(index + 1).padStart(2, '0');
  node.append(number);
  node.addEventListener('click', () => selectPaper(paper));
  node.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      selectPaper(paper);
    }
  });
  layer.append(node);
}

function renderNetwork() {
  const layer = makeSvgElement('g', { class: 'network-layer' });
  network.append(layer);

  categoryOrder.forEach((category) => {
    const { center, hub, label } = categories[category];
    const groupPapers = papers.filter((paper) => paper.category === category);
    const spokes = makeSvgElement('g', { class: `network-spokes ${category}`, 'aria-hidden': 'true' });
    const nodes = makeSvgElement('g', { class: 'network-nodes' });

    groupPapers.forEach((paper) => {
      const index = papers.indexOf(paper);
      const angle = -Math.PI / 2 + (index * 2 * Math.PI) / groupPapers.length;
      const position = {
        x: center.x + Math.cos(angle) * 112,
        y: center.y + Math.sin(angle) * 112
      };
      const start = {
        x: center.x + Math.cos(angle) * 53,
        y: center.y + Math.sin(angle) * 53
      };
      const end = {
        x: position.x - Math.cos(angle) * 27,
        y: position.y - Math.sin(angle) * 27
      };
      spokes.append(makeSvgElement('line', {
        x1: start.x.toFixed(1), y1: start.y.toFixed(1),
        x2: end.x.toFixed(1), y2: end.y.toFixed(1)
      }));
      addPaperNode(nodes, paper, index, position);
    });

    layer.append(spokes);
    layer.append(nodes);
    const hubCircle = makeSvgElement('circle', {
      class: `theme-hub ${category}`,
      cx: center.x, cy: center.y, r: '53'
    });
    layer.append(hubCircle);

    const hubText = makeSvgElement('text', { class: 'theme-label', x: center.x });
    hub.forEach((line, index) => {
      const span = makeSvgElement('tspan', { x: center.x, dy: index === 0 ? '-3' : '15' });
      span.textContent = line;
      hubText.append(span);
    });
    layer.append(hubText);

    const groupLabel = makeSvgElement('text', {
      class: 'theme-caption',
      x: center.x,
      y: center.y - 145
    });
    groupLabel.textContent = label.toUpperCase();
    layer.append(groupLabel);
  });
}

function renderLibrary() {
  categoryOrder.forEach((category) => {
    const section = document.createElement('section');
    section.className = 'library-group';
    const heading = document.createElement('h3');
    heading.textContent = categories[category].label;
    section.append(heading);

    const list = document.createElement('ol');
    papers.filter((paper) => paper.category === category).forEach((paper) => {
      const item = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'library-paper';
      button.dataset.paperId = paper.id;
      button.setAttribute('aria-pressed', 'false');

      const title = document.createElement('span');
      title.className = 'library-title';
      title.textContent = paper.title;
      const citation = document.createElement('span');
      citation.className = 'library-citation';
      citation.textContent = paper.citation;
      button.append(title, citation);
      button.addEventListener('click', () => selectPaper(paper));
      item.append(button);
      list.append(item);
    });

    section.append(list);
    library.append(section);
  });
}

renderNetwork();
renderLibrary();
selectPaper(papers[0]);
