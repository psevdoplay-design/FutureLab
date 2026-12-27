const model = document.getElementById('model');
const progressBar = document.getElementById('progressBar');

model.addEventListener('progress', (e) => {
    progressBar.style.width = (e.detail.totalProgress * 100) + '%';
});

model.addEventListener('load', () => {
    progressBar.parentElement.style.display = 'none';
    placeHotspots();
});

function placeHotspots() {
    const c = model.getBoundingBoxCenter(); 
    const d = model.getDimensions();       

    const h = d.y; 
    const w = d.x;
    const z = d.z;

    model.updateHotspot({
        name: 'hotspot-1',
        position: `${c.x}m ${c.y + h * 0.35}m ${c.z}m`,
        normal: '0m 0m 1m'
    });

    model.updateHotspot({
        name: 'hotspot-2',
        position: `${c.x}m ${c.y + h * 0.10}m ${c.z + z * 0.2}m`,
        normal: '0m 0m 1m'
    });

    model.updateHotspot({
        name: 'hotspot-3',
        position: `${c.x}m ${c.y - h * 0.05}m ${c.z + z * 0.15}m`,
        normal: '0m 0m 1m'
    });
}

let auto = true;
document.getElementById('rotateBtn').onclick = () => {
    auto = !auto;
    if (auto) model.setAttribute('auto-rotate', '');
    else model.removeAttribute('auto-rotate');
};

document.getElementById('frontBtn').onclick = () => model.cameraOrbit = '0deg 75deg 2.5m';
document.getElementById('sideBtn').onclick  = () => model.cameraOrbit = '90deg 75deg 2.5m';
document.getElementById('topBtn').onclick   = () => model.cameraOrbit = '0deg 5deg 2.5m';
document.getElementById('resetBtn').onclick = () => model.cameraOrbit = '0deg 75deg 2.5m';