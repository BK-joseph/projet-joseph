// Gestion des onglets des solutions
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
  button.addEventListener('click', () => {
    tabButtons.forEach(btn => btn.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active'));

    button.classList.add('active');
    const targetId = button.getAttribute('data-target');
    document.getElementById(targetId).classList.add('active');
  });
});

// Logique du simulateur de mix énergétique
const solarRange = document.getElementById('solarRange');
const storageRange = document.getElementById('storageRange');
const fossilRange = document.getElementById('fossilRange');

const solarVal = document.getElementById('solarVal');
const storageVal = document.getElementById('storageVal');
const fossilVal = document.getElementById('fossilVal');

const co2Output = document.getElementById('co2Output');
const stabilityOutput = document.getElementById('stabilityOutput');
const costOutput = document.getElementById('costOutput');
const advisorMessage = document.getElementById('advisorMessage');

function updateSimulation() {
  const solar = parseInt(solarRange.value);
  const storage = parseInt(storageRange.value);
  const fossil = parseInt(fossilRange.value);

  solarVal.textContent = solar;
  storageVal.textContent = storage;
  fossilVal.textContent = fossil;

  // Calcul simplifié de l'empreinte carbone (g CO2 / kWh)
  const co2 = Math.round((fossil * 7.5) + (solar * 0.4) + (storage * 0.3));
  co2Output.textContent = `${co2} g/kWh`;

  // Calcul de la stabilité du réseau
  const totalPower = solar + fossil;
  let stability = "Critique (Risque de coupure)";
  let advice = "La production totale est insuffisante pour couvrir la demande de la ville.";

  if (totalPower >= 85) {
    if (solar > 60 && storage < 45) {
      stability = "Instable (Intermittence)";
      advice = "Trop d'énergies intermittentes sans stockage suffisant : augmentez les batteries ou l'hydrogène.";
    } else if (co2 > 350) {
      stability = "Élevée (Mais polluante)";
      advice = "Le réseau est stable grâce aux centrales thermiques, mais les émissions de CO2 restent trop élevées.";
    } else {
      stability = "Optimale & Résiliente";
      advice = "Excellent équilibre ! Le stockage compense l'intermittence des renouvelables avec un faible impact carbone.";
    }
  }

  stabilityOutput.textContent = stability;

  // Estimation du coût (€ / MWh)
  const cost = Math.round(45 + (solar * 0.25) + (storage * 0.45) + (fossil * 0.35));
  costOutput.textContent = `${cost} €`;
  advisorMessage.textContent = advice;
}

solarRange.addEventListener('input', updateSimulation);
storageRange.addEventListener('input', updateSimulation);
fossilRange.addEventListener('input', updateSimulation);

// Initialisation au chargement
updateSimulation();