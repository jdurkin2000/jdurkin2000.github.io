"use strict";
const policies = [
  ["fixed", "Fixed nominal"], ["local_gaussian", "Local Gaussian"],
  ["local_predictive_t", "Local predictive t"], ["known_noise_gaussian", "Known-noise Gaussian"]
];
const controls = document.querySelector(".selectors");
function updateTable(){
  const fading = document.querySelector("#fading").value;
  const snr = Number(document.querySelector("#snr").value);
  const offset = Number(document.querySelector("#offset").value);
  const selected = STUDY_ROWS.filter(r => r.fading === fading && r.snr_nominal_db === snr && r.noise_offset_db === offset);
  const body = document.querySelector("#rows");
  const channel = fading === "rayleigh" ? "Rayleigh" : "Rician, K = 6 dB";
  const sign = offset > 0 ? "+" : "";
  document.querySelector("#condition").textContent = channel + " · nominal reflected SNR " + snr + " dB · noise offset " + sign + offset + " dB";
  body.replaceChildren();
  for (const [key,name] of policies){
    const row = selected.find(r => r.policy === key);
    const tr = document.createElement("tr");
    const heading = document.createElement("th");
    heading.scope="row"; heading.textContent=name; tr.append(heading);
    for (const [metric,precision] of [["pfa",3],["pd",2]]){
      const cell = document.createElement("td");
      const interval = document.createElement("small");
      const formatter = new Intl.NumberFormat("en-US", {style:"percent", minimumFractionDigits:precision, maximumFractionDigits:precision});
      const fmt = v => formatter.format(v).replace("%","");
      interval.textContent="[" + fmt(row[metric+"_low"]) + "–" + fmt(row[metric+"_high"]) + "]%";
      cell.append(fmt(row[metric])+"% ", interval);
      tr.append(cell);
    }
    body.append(tr);
  }
}
controls.addEventListener("change",updateTable);
updateTable();
