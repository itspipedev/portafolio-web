import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import gsap from "gsap";
import { TechIcons } from "../components/TechIcons";

// --- CONFIGURATION ---
const CONFIG = {
    CAMERA: {
        FOV: 44,
        POS: { x: 0, y: 18, z: 20 },
        LOOK: { x: 0, y: 0, z: -1 },
    },
    LIGHTS: {
        AMBIENT: 1.5,
        KEY_INTENSITY: 4.0,
        RIM_INTENSITY: 5.0,
        FILL_INTENSITY: 2.0,
    },
    COLORS: {
        BG: 0x0a0a0a,
        DESK: 0x101010,
        MAT: 0x151515,
        BG_LIGHT: 0xfafafa,
        DESK_LIGHT: 0x101010,
        MAT_LIGHT: 0x151515,
    },
};

// --- HELPERS ---
const getIcon = (skill: string) =>
    TechIcons[skill] || TechIcons["Default"] || "";

const skillColors: Record<string, string> = {
    React: "#61dafb",
    Angular: "#dd0031",
    Vue: "#42b883",
    Astro: "#ff5d01",
    Node: "#339933",
    Express: "#000000",
    NestJS: "#e0234e",
    PostgreSQL: "#336791",
    MySQL: "#4479a1",
    MongoDB: "#47a248",
    Docker: "#2496ed",
    Git: "#f05032",
    TypeScript: "#3178c6",
    JavaScript: "#f7df1e",
    Python: "#3776ab",
    Tailwind: "#06b6d4",
    GSAP: "#88ce02",
    Ionic: "#3880ff",
    "React Native": "#61dafb",
    Flutter: "#02569b",
    PHP: "#777bb4",
    "C#": "#239120",
    "C++": "#00599c",
    "Node.js": "#339933",
    PostGIS: "#336791",
    SQLite: "#003b57",
    n8n: "#ff6d5a",
    "Telegram Bots": "#0088cc",
    "Sensores IoT": "#4caf50",
    TensorFlow: "#ff6f00",
    Linux: "#fcc624",
    Terminal: "#4b5563",
    Code: "#2563eb",
    System: "#ffffff",
};

// --- STATE ---
let scene: THREE.Scene, camera: THREE.PerspectiveCamera, renderer: THREE.WebGLRenderer, controls: OrbitControls;
let raycaster: THREE.Raycaster, mouse: THREE.Vector2;
let deskMat: THREE.Mesh, desk: THREE.Mesh, mousePad: THREE.Mesh;
let mouseGroup: THREE.Group;
let monitorCtx: CanvasRenderingContext2D | null, monitorTexture: THREE.CanvasTexture;
let monitorMesh: THREE.Mesh;
let keyboardChassis: THREE.Mesh;
let hoveredKey: THREE.Mesh | null = null;
let isDraggingMouse = false;
let keys: { mesh: THREE.Mesh; initialY: number; skill?: string }[] = [];
let lastCursorX = 1024;
let lastCursorY = 400;
let volumeLevel = 50;
let volumeKnob: THREE.Group;
let showVolumeUI = false;
let volumeUITimeout: ReturnType<typeof setTimeout>;
let isDraggingKnob = false;
let knobStartY = 0;
let mouseWheel: THREE.Mesh;
let wheelRotation = 0;
let isDark = true;
let isRenderActive = false;
let animationFrameId: number;

// --- MAIN ENTRY POINT ---
export function startSkills3D(canvasId: string) {
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement;
    const loadingEl = document.getElementById("skills-loading");

    if (!canvas) return () => {};

    if (loadingEl) {
        loadingEl.style.opacity = "0";
        setTimeout(() => {
            loadingEl.style.display = "none";
        }, 300);
    }

    // Reset State
    hoveredKey = null;
    keys = [];
    isDraggingMouse = false;
    isDraggingKnob = false;
    isRenderActive = false;

    // Dispose old renderer if exists (safety)
    if (renderer) {
        renderer.dispose();
        renderer.forceContextLoss();
    }
    if (scene) {
        scene.clear();
    }

    checkTheme();

    // 1. SCENE
    scene = new THREE.Scene();
    updateThemeColors();
    scene.fog = new THREE.FogExp2(
        isDark ? CONFIG.COLORS.BG : CONFIG.COLORS.BG_LIGHT,
        0.02
    );

    // 2. CAMERA
    camera = new THREE.PerspectiveCamera(CONFIG.CAMERA.FOV, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    camera.position.set(CONFIG.CAMERA.POS.x, CONFIG.CAMERA.POS.y, CONFIG.CAMERA.POS.z);
    camera.lookAt(CONFIG.CAMERA.LOOK.x, CONFIG.CAMERA.LOOK.y, CONFIG.CAMERA.LOOK.z);

    // 3. RENDERER
    renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
    });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;

    // 4. SETUP
    setupLighting();
    createDesk();
    createDeskMat();
    createMousePad();
    createPremiumKeyboard();
    createMonitor();
    createPremiumMouse();

    raycaster = new THREE.Raycaster();
    mouse = new THREE.Vector2();
    
    // Listeners
    const cleanupListeners = setupEventListeners(canvas);
    
    // Theme Observer
    const cleanupTheme = setupThemeObserver();

    // Loop
    isRenderActive = true;
    loop();

    function loop() {
        if (!isRenderActive) return;
        animationFrameId = requestAnimationFrame(loop);
        animate();
    }

    return () => {
        isRenderActive = false;
        cancelAnimationFrame(animationFrameId);
        cleanupListeners();
        cleanupTheme();
        if (renderer) {
            renderer.dispose();
            renderer.forceContextLoss();
        }
    };
}

function animate() {
    if (!scene || !camera || !renderer) return;

    raycaster.setFromCamera(mouse, camera);

    // Virtal Cursor Logic
    let cursorX = lastCursorX;
    let cursorY = lastCursorY;

    if (mousePad) {
        const intersects = raycaster.intersectObject(mousePad);
        if (intersects.length > 0) {
            const pt = intersects[0].point;
            if (isDraggingMouse) {
                const targetX = Math.max(4.5, Math.min(11.5, pt.x));
                const targetZ = Math.max(2.5, Math.min(11.5, pt.z));
                mouseGroup.position.x += (targetX - mouseGroup.position.x) * 0.15;
                mouseGroup.position.z += (targetZ - mouseGroup.position.z) * 0.15;
            }
            const relX = (mouseGroup.position.x - 4.5) / 7;
            const relY = (mouseGroup.position.z - 2.5) / 9;
            cursorX = Math.max(0, Math.min(2048, relX * 2048));
            cursorY = Math.max(0, Math.min(800, relY * 800));
            lastCursorX = cursorX;
            lastCursorY = cursorY;
        }
    }

    // Keyboard Logic
    let activeSkill: string | null = null;
    const intersects = raycaster.intersectObjects(keys.map((k) => k.mesh));

    if (intersects.length > 0) {
        const keyMesh = intersects[0].object as THREE.Mesh;
        if (hoveredKey !== keyMesh) {
            if (hoveredKey) {
                gsap.to(hoveredKey.position, { y: 0.4, duration: 0.12, ease: "back.out(1.2)" });
                const mats = hoveredKey.material as THREE.Material[];
                if (Array.isArray(mats) && mats[2]) (mats[2] as THREE.MeshStandardMaterial).emissiveIntensity = 0.4;
            }
            hoveredKey = keyMesh;
            document.body.style.cursor = "pointer";
            gsap.to(keyMesh.position, { y: 0.25, duration: 0.06, ease: "power1.in" });
            const mats = keyMesh.material as THREE.Material[];
            if (Array.isArray(mats) && mats[2]) (mats[2] as THREE.MeshStandardMaterial).emissiveIntensity = 2.0;
        }
        activeSkill = keyMesh.userData.skill;
    } else {
        if (hoveredKey) {
            gsap.to(hoveredKey.position, { y: 0.4, duration: 0.12, ease: "back.out(1.2)" });
            const mats = hoveredKey.material as THREE.Material[];
            if (Array.isArray(mats) && mats[2]) (mats[2] as THREE.MeshStandardMaterial).emissiveIntensity = 0.4;
            hoveredKey = null;
            document.body.style.cursor = "default";
        }
    }

    updateMonitorContent(activeSkill, { x: cursorX, y: cursorY });
    renderer.render(scene, camera);
}

function checkTheme() {
    if (typeof document !== "undefined") {
        isDark = document.documentElement.getAttribute("data-theme") !== "light";
    }
}

function setupThemeObserver() {
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.attributeName === "data-theme") {
                checkTheme();
                updateThemeColors();
            }
        });
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
}

function updateThemeColors() {
    const bg = isDark ? CONFIG.COLORS.BG : CONFIG.COLORS.BG_LIGHT;
    const deskColor = isDark ? CONFIG.COLORS.DESK : CONFIG.COLORS.DESK_LIGHT;
    const matColor = isDark ? CONFIG.COLORS.MAT : CONFIG.COLORS.MAT_LIGHT;

    if (scene) {
        scene.background = null;
        if (scene.fog) scene.fog.color.set(bg);
    }
    if (desk) (desk.material as THREE.MeshStandardMaterial).color.set(deskColor);
    if (deskMat) (deskMat.material as THREE.MeshStandardMaterial).color.set(matColor);
    if (keyboardChassis) (keyboardChassis.material as THREE.MeshStandardMaterial).color.set(0xa89888);
}

function setupLighting() {
    const ambient = new THREE.AmbientLight(0xffffff, CONFIG.LIGHTS.AMBIENT);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0xffffff, CONFIG.LIGHTS.KEY_INTENSITY);
    keyLight.position.set(-10, 15, 10);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.bias = -0.0001;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xcfd8dc, CONFIG.LIGHTS.FILL_INTENSITY);
    fillLight.position.set(10, 8, 8);
    scene.add(fillLight);
    const rimLight = new THREE.SpotLight(0x00fa9a, CONFIG.LIGHTS.RIM_INTENSITY);
    rimLight.position.set(0, 15, -15);
    rimLight.lookAt(0, 0, 0);
    scene.add(rimLight);
}

function createDesk() {
    const geo = new THREE.PlaneGeometry(200, 200);
    const mat = new THREE.MeshStandardMaterial({ color: isDark ? CONFIG.COLORS.DESK : CONFIG.COLORS.DESK_LIGHT, roughness: 0.5, metalness: 0.1 });
    desk = new THREE.Mesh(geo, mat);
    desk.rotation.x = -Math.PI / 2;
    desk.position.y = -0.6;
    desk.receiveShadow = true;
    scene.add(desk);
}

function createDeskMat() {
    const width = 32, depth = 16;
    const geo = new THREE.PlaneGeometry(width, depth);
    const mat = new THREE.MeshStandardMaterial({ color: isDark ? CONFIG.COLORS.MAT : CONFIG.COLORS.MAT_LIGHT, roughness: 0.9, metalness: 0.0, side: THREE.DoubleSide });
    deskMat = new THREE.Mesh(geo, mat);
    deskMat.rotation.x = -Math.PI / 2;
    deskMat.position.set(0, -0.58, 7);
    deskMat.receiveShadow = true;
    scene.add(deskMat);
}

function createMousePad() {
    const width = 8, depth = 10, height = 0.08;
    const geo = new THREE.BoxGeometry(width, height, depth);
    const mat = new THREE.MeshStandardMaterial({ color: isDark ? 0x0a0a0a : 0x999999, roughness: 0.98, metalness: 0.0 });
    mousePad = new THREE.Mesh(geo, mat);
    mousePad.position.set(8, -0.58, 7);
    mousePad.receiveShadow = true;
    scene.add(mousePad);
}

function createPremiumKeyboard() {
    const group = new THREE.Group();
    const w = 15, d = 6, h = 0.5;
    const chassisGeo = new THREE.BoxGeometry(w, h, d);
    const chassisMat = new THREE.MeshStandardMaterial({ color: 0xa89888, roughness: 0.7, metalness: 0.05 });
    const chassis = new THREE.Mesh(chassisGeo, chassisMat);
    chassis.position.y = -0.1;
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    keyboardChassis = chassis;
    group.add(chassis);

    const ledGeo = new THREE.BoxGeometry(w + 0.2, 0.15, d + 0.2);
    const ledMat = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xff6600, emissiveIntensity: 2.0, transparent: true, opacity: 0.7 });
    const ledMesh = new THREE.Mesh(ledGeo, ledMat);
    ledMesh.position.y = -0.36;
    group.add(ledMesh);

    // Volume Wheel
    const wheelGroup = new THREE.Group();
    const wheelGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.35, 32);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.9, roughness: 0.2 });
    const knob = new THREE.Mesh(wheelGeo, wheelMat);
    knob.position.y = 0.5;
    wheelGroup.add(knob);
    const ringGeo = new THREE.TorusGeometry(0.4, 0.03, 16, 32);
    const ringMat = new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x10b981, emissiveIntensity: 2.0 });
    const ledRing = new THREE.Mesh(ringGeo, ringMat);
    ledRing.rotation.x = Math.PI / 2;
    ledRing.position.y = 0.68;
    wheelGroup.add(ledRing);
    wheelGroup.position.set(6.8, 0, -2.2);
    group.add(wheelGroup);
    volumeKnob = wheelGroup;

    // Keys
    const skillList = Object.keys(skillColors);
    const cols = 10, rows = 3;
    const keyBaseSize = 0.85, keyHeight = 0.5;
    const keyGeo = new THREE.BoxGeometry(keyBaseSize, keyHeight, keyBaseSize);
    const baseKeyMat = new THREE.MeshStandardMaterial({ color: 0xfafafa, roughness: 0.5, metalness: 0.1 });
    const redKeyMat = new THREE.MeshStandardMaterial({ color: 0xff4444, roughness: 0.5, metalness: 0.1 });

    let idx = 0;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (idx >= skillList.length) break;
            const skill = skillList[idx];
            const color = skillColors[skill] || "#333";
            const x = (c - (cols - 1) / 2) * 1.2;
            const z = (r - (rows - 0.5) / 2) * 1.2 - 0.6;
            const isAccentKey = idx < 2 || idx >= skillList.length - 2;
            const keyMesh = new THREE.Mesh(keyGeo, isAccentKey ? redKeyMat.clone() : baseKeyMat.clone());
            keyMesh.position.set(x, 0.4, z);
            keyMesh.castShadow = true;
            keyMesh.userData = { skill };

            const iconCtx = document.createElement("canvas").getContext("2d");
            if (iconCtx) {
                iconCtx.canvas.width = 64; iconCtx.canvas.height = 64;
                iconCtx.fillStyle = "#f0f0f0"; iconCtx.fillRect(0, 0, 64, 64);
                const img = new Image();
                let iconSrc = getIcon(skill);
                if (iconSrc.trim().startsWith("<svg")) iconSrc = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(iconSrc)}`;
                img.src = iconSrc;
                img.onload = () => {
                    iconCtx.drawImage(img, 8, 8, 48, 48);
                    const tex = new THREE.CanvasTexture(iconCtx.canvas);
                    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
                    const currentMat = keyMesh.material as THREE.MeshStandardMaterial;
                    const matArray = Array(6).fill(currentMat);
                    const topMat = currentMat.clone();
                    topMat.map = tex; topMat.emissiveMap = tex; topMat.emissive = new THREE.Color(color); topMat.emissiveIntensity = 1.2; topMat.color.set(0x000000);
                    matArray[2] = topMat;
                    keyMesh.material = matArray as any;
                };
            }
            group.add(keyMesh);
            keys.push({ mesh: keyMesh, initialY: 0.4, skill });

            const ledBorderGeo = new THREE.BoxGeometry(keyBaseSize + 0.1, 0.05, keyBaseSize + 0.1);
            const ledBorderMat = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: new THREE.Color(color), emissiveIntensity: 1.5, transparent: true, opacity: 0.8 });
            const ledBorder = new THREE.Mesh(ledBorderGeo, ledBorderMat);
            ledBorder.position.set(x, 0.15, z);
            group.add(ledBorder);

            const frameBorderGeo = new THREE.BoxGeometry(keyBaseSize + 0.08, keyHeight + 0.05, keyBaseSize + 0.08);
            const frameBorderMat = new THREE.MeshStandardMaterial({ color: 0xd0d0d0, roughness: 0.6, metalness: 0.15 });
            const frameBorder = new THREE.Mesh(frameBorderGeo, frameBorderMat);
            frameBorder.position.set(x, 0.38, z);
            group.add(frameBorder);
            idx++;
        }
    }
    
    // Spacebar stuff (simplified)
    const bottomRowZ = 2.4;
    const spaceGeo = new THREE.BoxGeometry(6, 0.5, 0.85);
    const spaceMesh = new THREE.Mesh(spaceGeo, baseKeyMat.clone());
    spaceMesh.position.set(0, 0.4, bottomRowZ);
    spaceMesh.castShadow = true;
    group.add(spaceMesh);

    group.position.set(-4, 0, 7);
    scene.add(group);
}

function createPremiumMouse() {
    mouseGroup = new THREE.Group();
    const mouseMaterial = new THREE.MeshStandardMaterial({ color: 0xf0ebe5, roughness: 0.4, metalness: 0.1 });
    const bodyGeo = new THREE.CapsuleGeometry(1.2, 2.5, 4, 12);
    const body = new THREE.Mesh(bodyGeo, mouseMaterial);
    body.rotation.x = Math.PI / 2; body.scale.set(1, 1, 0.5);
    mouseGroup.add(body);

    const wheelGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.45, 24);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x000000, roughness: 0.6, metalness: 0.5 });
    const wheel = new THREE.Mesh(wheelGeo, wheelMat);
    wheel.rotation.z = Math.PI / 2; wheel.position.set(0, 0.48, -0.8);
    mouseGroup.add(wheel);
    mouseWheel = wheel;

    const wheelLEDGeo = new THREE.TorusGeometry(0.27, 0.05, 12, 24);
    const wheelLEDMat = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0x00ffff, emissiveIntensity: 3.0 });
    const wheelLED = new THREE.Mesh(wheelLEDGeo, wheelLEDMat);
    wheelLED.rotation.y = Math.PI / 2; wheelLED.position.set(0, 0.48, -0.8);
    mouseGroup.add(wheelLED);

    mouseGroup.position.set(8, -0.3, 7);
    scene.add(mouseGroup);
}

function createMonitor() {
    const group = new THREE.Group();
    group.position.set(0, 0, -2);
    const standMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.4, metalness: 0.5 });
    const baseGeo = new THREE.BoxGeometry(8, 0.2, 5);
    const base = new THREE.Mesh(baseGeo, standMat);
    base.position.y = -0.5;
    group.add(base);
    const neck = new THREE.Mesh(new THREE.BoxGeometry(2, 4, 0.5), standMat);
    neck.position.set(0, 1.5, -1);
    neck.rotation.x = 0.05;
    group.add(neck);

    const screenGroup = new THREE.Group();
    screenGroup.position.set(0, 4.5, 0);
    screenGroup.rotation.x = -0.15;
    group.add(screenGroup);

    const w = 24, h = 10;
    const outerFrameGeo = new THREE.BoxGeometry(w + 0.4, h + 0.4, 0.6);
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0a, roughness: 0.3, metalness: 0.7 });
    const outerFrame = new THREE.Mesh(outerFrameGeo, frameMat);
    screenGroup.add(outerFrame);

    const displayGeo = new THREE.PlaneGeometry(w - 0.1, h - 0.1);
    const monitorCanvas = document.createElement("canvas");
    monitorCanvas.width = 2048; monitorCanvas.height = 800;
    monitorCtx = monitorCanvas.getContext("2d");
    monitorTexture = new THREE.CanvasTexture(monitorCanvas);
    monitorTexture.minFilter = THREE.LinearFilter;
    monitorTexture.magFilter = THREE.LinearFilter;
    const displayMat = new THREE.MeshStandardMaterial({ color: 0x000000, roughness: 0.2, metalness: 0.8, map: monitorTexture, emissive: 0xffffff, emissiveMap: monitorTexture, emissiveIntensity: 1.0 });
    monitorMesh = new THREE.Mesh(displayGeo, displayMat);
    monitorMesh.position.set(0, 0, 0.31);
    screenGroup.add(monitorMesh);

    updateMonitorContent(null, { x: 1024, y: 400 });
    scene.add(group);
}

function updateMonitorContent(skill: string | null, cursor: { x: number; y: number }) {
    if (!monitorCtx) return;
    const ctx = monitorCtx;
    const w = ctx.canvas.width;
    const h = ctx.canvas.height;
    
    // BG
    const gr = ctx.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, "#050510"); gr.addColorStop(1, "#101025");
    ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);

    // Grid
    ctx.strokeStyle = "rgba(255, 255, 255, 0.05)"; ctx.lineWidth = 2;
    for (let i = 0; i < w; i += 100) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke(); }
    for (let i = 0; i < h; i += 100) { ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke(); }

    if (skill) {
        const color = skillColors[skill] || "#fff";
        ctx.shadowBlur = 80; ctx.shadowColor = color; ctx.fillStyle = color;
        ctx.font = "bold 150px 'Outfit', sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(skill.toUpperCase(), w / 2, h / 2 - 50);
        
        ctx.shadowBlur = 0; ctx.fillStyle = "rgba(255,255,255,0.7)"; ctx.font = "50px 'Outfit', sans-serif";
        const canvas = document.getElementById("skills-canvas");
        const selectedText = canvas?.dataset.selected || "SELECTED TECHNOLOGY";
        ctx.fillText(selectedText, w / 2, h / 2 + 80);
    } else {
        const canvas = document.getElementById("skills-canvas");
        const systemText = canvas?.dataset.system || "SYSTEM ONLINE";
        const waitingText = canvas?.dataset.waiting || "WAITING FOR INPUT...";
        ctx.shadowBlur = 40; ctx.shadowColor = "#00ffcc"; ctx.fillStyle = "#00ffcc";
        ctx.font = "bold 100px Courier New"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(systemText, w / 2, h / 2);
        ctx.font = "40px Courier New"; ctx.fillStyle = "rgba(0, 255, 204, 0.6)";
        ctx.fillText(waitingText, w / 2, h / 2 + 100);
    }

    // Cursor
    if (cursor) {
        ctx.shadowBlur = 10; ctx.shadowColor = "#fff"; ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.moveTo(cursor.x, cursor.y);
        ctx.lineTo(cursor.x + 0, cursor.y + 40);
        ctx.lineTo(cursor.x + 12, cursor.y + 28);
        ctx.lineTo(cursor.x + 28, cursor.y + 36);
        ctx.lineTo(cursor.x + 32, cursor.y + 28);
        ctx.lineTo(cursor.x + 16, cursor.y + 20);
        ctx.lineTo(cursor.x + 40, cursor.y + 10);
        ctx.closePath();
        ctx.fill();
    }
    
    // Volume
    if (showVolumeUI) {
        const volX = w - 300, volY = 100, volW = 250, volH = 80;
        ctx.fillStyle = "rgba(0, 0, 0, 0.8)"; ctx.fillRect(volX, volY, volW, volH);
        ctx.strokeStyle = "#00aaff"; ctx.lineWidth = 2; ctx.strokeRect(volX, volY, volW, volH);
        ctx.fillStyle = "#00aaff"; ctx.font = "bold 40px Arial"; ctx.fillText("🔊", volX + 20, volY + 55);
        const barX = volX + 80, barY = volY + 25, barW = 150, barH = 30;
        ctx.fillStyle = "rgba(255, 255, 255, 0.2)"; ctx.fillRect(barX, barY, barW, barH);
        const fillW = (volumeLevel / 100) * barW;
        ctx.fillStyle = "#00aaff"; ctx.fillRect(barX, barY, fillW, barH);
        ctx.fillStyle = "#fff"; ctx.font = "bold 24px Arial"; ctx.textAlign = "center";
        ctx.fillText(`${Math.round(volumeLevel)}%`, barX + barW / 2, barY + 22);
        ctx.textAlign = "left";
    }

    monitorTexture.needsUpdate = true;
}

function setupEventListeners(canvas: HTMLCanvasElement) {
    const updateCameraResponse = () => {
        if (camera && renderer) {
            camera.aspect = canvas.clientWidth / canvas.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(canvas.clientWidth, canvas.clientHeight);
            if (canvas.clientWidth < 768) {
                gsap.to(camera.position, { x: 0, y: 28, z: 32, duration: 1, ease: "power2.out" });
            } else {
                gsap.to(camera.position, { x: CONFIG.CAMERA.POS.x, y: CONFIG.CAMERA.POS.y, z: CONFIG.CAMERA.POS.z, duration: 1, ease: "power2.out" });
            }
        }
    };
    window.addEventListener("resize", updateCameraResponse);
    updateCameraResponse();

    const onMouseMove = (e: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };
    canvas.addEventListener("mousemove", onMouseMove);

    const onMouseDown = (e: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(new THREE.Vector2(x, y), camera);

        if (volumeKnob) {
            const intersects = raycaster.intersectObjects(volumeKnob.children, true);
            if (intersects.length > 0) {
                isDraggingKnob = true; knobStartY = e.clientY; return;
            }
        }
        const keyIntersects = raycaster.intersectObjects(keys.map((k) => k.mesh));
        if (keyIntersects.length > 0) {
            const clickedKey = keyIntersects[0].object as THREE.Mesh;
            gsap.to(clickedKey.position, { y: 0.15, duration: 0.05, onComplete: () => {
                gsap.to(clickedKey.position, { y: clickedKey.userData.initialY || 0.4, duration: 0.15 });
            }});
            return;
        }
        isDraggingMouse = true;
    };
    canvas.addEventListener("mousedown", onMouseDown);

    const onWindowMouseUp = () => { isDraggingMouse = false; isDraggingKnob = false; };
    window.addEventListener("mouseup", onWindowMouseUp);

    const onWindowMouseMove = (e: MouseEvent) => {
        if (isDraggingKnob) {
            const deltaY = knobStartY - e.clientY;
            volumeLevel = Math.max(0, Math.min(100, volumeLevel + deltaY * 0.5));
            knobStartY = e.clientY;
            if (volumeKnob) volumeKnob.rotation.y = (volumeLevel / 100) * Math.PI * 2;
            showVolumeUI = true; clearTimeout(volumeUITimeout); volumeUITimeout = setTimeout(() => { showVolumeUI = false; }, 2000);
        }
    };
    window.addEventListener("mousemove", onWindowMouseMove);

    const onWheel = (e: WheelEvent) => {
        if (mouseWheel) {
            wheelRotation += e.deltaY > 0 ? 0.2 : -0.2;
            mouseWheel.rotation.x = wheelRotation;
        }
    };
    canvas.addEventListener("wheel", onWheel, { passive: true });

    return () => {
        window.removeEventListener("resize", updateCameraResponse);
        window.removeEventListener("mouseup", onWindowMouseUp);
        window.removeEventListener("mousemove", onWindowMouseMove);
        canvas.removeEventListener("mousemove", onMouseMove);
        canvas.removeEventListener("mousedown", onMouseDown);
        canvas.removeEventListener("wheel", onWheel);
    };
}
