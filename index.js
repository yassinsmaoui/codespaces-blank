const width = 800;
const height = 800;

document.querySelector('.container').setAttribute('width', width);

const svg = d3.select('svg').attr("width", width).attr("height", height);

const text = svg.append("text")
  .attr('y', 30)
  .attr('x', width / 2)
  .attr("text-anchor", "middle")
  .attr("font-size", "18px")
  .attr("font-weight", "bold")
  .attr("fill", "#8B4513");

// Fonction pour formater les grands nombres
function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(2) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

// Charger les données
Promise.all([
  d3.json('https://cdn.jsdelivr.net/npm/morocco-map/data/regions.json'),
  d3.json('region_data.json')
]).then(([mapData, populationData]) => {
  
  const regions = topojson.feature(mapData, mapData.objects.regions);
  const projection = d3.geoMercator().fitSize([width, height], regions);
  const pathGenerator = d3.geoPath().projection(projection);

  svg.selectAll('path').data(regions.features)
    .enter().append('path')
    .attr('class', 'region')
    .attr('d', pathGenerator)
    .on('mouseover', function (d) {
      const regionNameAr = d.properties['name:ar'];
      const regionNameFr = d.properties['name:fr'];
      
      // Afficher le nom arabe en haut
      text.text(regionNameAr);
      
      // Rechercher les données par nom arabe
      const data = populationData[regionNameAr];
      
      // Afficher les informations dans la boîte
      const infoBox = document.getElementById('info-box');
      
      if (data && data.pop > 0) {
        const tailleAvg = (data.pop / data.men).toFixed(1);
        
        infoBox.innerHTML = `
          <h2>${regionNameAr}</h2>
          <div style="color: #666; margin-bottom: 15px; font-size: 14px;">${data.nom_fr}</div>
          
          <div class="stat">
            <label>👥 Population</label>
            <value>${data.pop.toLocaleString('fr-FR')} <span style="color: #999; font-size: 12px;">(${data.pct}%)</span></value>
          </div>
          
          <div class="stat">
            <label>🏠 Ménages</label>
            <value>${data.men.toLocaleString('fr-FR')}</value>
          </div>
          
          <div class="stat">
            <label>🏘️ Douars</label>
            <value>${data.dou.toLocaleString('fr-FR')}</value>
          </div>
          
          <div class="stat" style="background: #e8f4f8;">
            <label>👨‍👩‍👧‍👦 Taille moy. ménage</label>
            <value>${tailleAvg} pers.</value>
          </div>
        `;
      } else {
        infoBox.innerHTML = `
          <h2>${regionNameAr}</h2>
          <div style="color: #666; margin-bottom: 15px; font-size: 14px;">${regionNameFr}</div>
          <p style="color: #999; font-style: italic;">Données non disponibles pour cette région</p>
        `;
      }
    })
    .on('mouseout', function () {
      text.text("");
      const infoBox = document.getElementById('info-box');
      infoBox.innerHTML = `
        <h2>Informations</h2>
        <p style="color: #999; font-style: italic;">Survolez une région pour voir les détails</p>
      `;
    });
}).catch(error => {
  console.error('Erreur lors du chargement des données:', error);
  alert('Erreur: ' + error.message);
});