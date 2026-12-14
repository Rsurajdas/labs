const { OSUtils } = require("node-os-utils");
const dayjs = require("dayjs");
const duration = require("dayjs/plugin/duration");

dayjs.extend(duration);

const osUtils = new OSUtils();
let cpuOverload = 80;

function formatUptime(seconds) {
  return dayjs.duration(seconds, "seconds").format("D[d] H[h] m[m] s[s]");
}

osUtils.cpu.info().then((info) => {
  document.getElementById("cpu-model").innerText = info.data.model;
});

setInterval(() => {
  osUtils.cpu.usage().then((usage) => {
    const used = Number(usage.data);
    const progressBar = document.getElementById("cpu-progress");
    progressBar.style.width = `${used.toFixed(0)}%`;
    if (used >= cpuOverload) {
      progressBar.style.backgroundColor = "#f00";
    } else {
      progressBar.style.backgroundColor = "#30c88b";
    }
    document.getElementById("cpu-usage").innerText = `${used.toFixed(0)}%`;
    document.getElementById("cpu-free").innerText =
      `${(100 - used).toFixed(0)}%`;
  });
}, 2000);

osUtils.overview().then((data) => {
  document.getElementById("mem-total").innerText = data.memory.total;
  document.getElementById("mem-avail").innerText = data.memory.available;
  document.getElementById("comp-name").innerText = data.system.hostname;
  document.getElementById("sys-uptime").innerText = formatUptime(
    data.system.uptime,
  );
  document.getElementById("os").innerText =
    `${data.system.kernel} ${data.system.arch}`;
});
