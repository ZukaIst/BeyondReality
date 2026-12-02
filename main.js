
// BEYOND REALITY
// Interactive Dream World


// Create a soft glowing texture

function createGlowTexture() {

    const canvas = document.createElement("canvas");

    canvas.width = 64;
    canvas.height = 64;

    const ctx = canvas.getContext("2d");

    const glow = ctx.createRadialGradient(
        32, 32, 0,
        32, 32, 32
    );

    glow.addColorStop(0, "rgba(255,255,255,1)");
    glow.addColorStop(0.15, "rgba(255,255,255,0.95)");
    glow.addColorStop(0.4, "rgba(255,255,255,0.35)");
    glow.addColorStop(1, "rgba(255,255,255,0)");

    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 64, 64);

    return new THREE.CanvasTexture(canvas);
}


// 1. STAR FIELD

AFRAME.registerComponent("star-field", {

    schema: {
        count: { type: "number", default: 1800 },
        radius: { type: "number", default: 85 }
    },

    init: function () {

        const colors = [
            "#FFFFFF",
            "#FFF4CC",
            "#DFF6FF",
            "#E8D6FF",
            "#FFD9E8"
        ];

        this.layers = [];

        const texture = createGlowTexture();

        // Three layers with different star sizes

        for (let layer = 0; layer < 3; layer++) {

            const positions = [];
            const starColors = [];

            const count = Math.floor(this.data.count / 3);

            for (let i = 0; i < count; i++) {

                // Random positions in every direction

                const theta = Math.random() * Math.PI * 2;

                const phi = Math.acos(
                    2 * Math.random() - 1
                );

                const radius =
                    this.data.radius *
                    (0.75 + Math.random() * 0.25);

                const x =
                    radius * Math.sin(phi) * Math.cos(theta);

                const y =
                    radius * Math.cos(phi);

                const z =
                    radius * Math.sin(phi) * Math.sin(theta);

                positions.push(x, y, z);

                const color = new THREE.Color(
                    colors[Math.floor(Math.random() * colors.length)]
                );

                starColors.push(color.r, color.g, color.b);
            }

            const geometry = new THREE.BufferGeometry();

            geometry.setAttribute(
                "position",
                new THREE.Float32BufferAttribute(positions, 3)
            );

            geometry.setAttribute(
                "color",
                new THREE.Float32BufferAttribute(starColors, 3)
            );

            const material = new THREE.PointsMaterial({

                size: [0.25, 0.4, 0.65][layer],

                map: texture,

                vertexColors: true,

                transparent: true,

                opacity: 0.9,

                depthWrite: false,

                blending: THREE.AdditiveBlending,

                sizeAttenuation: true

            });

            const stars = new THREE.Points(
                geometry,
                material
            );

            this.el.setObject3D(
                "starLayer" + layer,
                stars
            );

            this.layers.push(stars);
        }
    },

    // Twinkling stars

    tick: function (time) {

        this.layers.forEach(function (stars, index) {

            stars.material.opacity =
                0.7 + Math.sin(
                    time * 0.001 + index * 2
                ) * 0.25;

        });
    }
});


// 2. FLOATING STAR DUST

AFRAME.registerComponent("star-dust", {

    schema: {
        count: { type: "number", default: 100 }
    },

    init: function () {

        const positions = [];

        for (let i = 0; i < this.data.count; i++) {

            const x = (Math.random() - 0.5) * 22;
            const y = (Math.random() - 0.5) * 10;
            const z = (Math.random() - 0.5) * 22;

            positions.push(x, y, z);
        }

        const geometry = new THREE.BufferGeometry();

        geometry.setAttribute(
            "position",
            new THREE.Float32BufferAttribute(positions, 3)
        );

        const material = new THREE.PointsMaterial({

            color: "#FFF2D1",

            size: 0.12,

            map: createGlowTexture(),

            transparent: true,

            opacity: 0.8,

            depthWrite: false,

            blending: THREE.AdditiveBlending

        });

        this.dust = new THREE.Points(
            geometry,
            material
        );

        this.el.setObject3D("dust", this.dust);
    },

    tick: function (time) {

        this.dust.rotation.y = time * 0.00004;

        this.dust.position.y =
            Math.sin(time * 0.0005) * 0.6;

        this.dust.material.opacity =
            0.65 + Math.sin(time * 0.001) * 0.25;
    }
});


// 3. FLOATING STAIRS

AFRAME.registerComponent("dream-stairs", {

    schema: {
        count: { type: "number", default: 12 }
    },

    init: function () {

        for (let i = 0; i < this.data.count; i++) {

            const step = document.createElement("a-box");

            step.setAttribute("width", 2);
            step.setAttribute("height", 0.35);
            step.setAttribute("depth", 0.8);

            step.setAttribute("position", {

                x: 0,
                y: i * 0.5 + 0.2,
                z: i * -0.8

            });

            step.setAttribute(
                "color",
                i % 2 === 0 ? "#FFFFFF" : "#FCE1E8"
            );

            step.setAttribute("material", {

                roughness: 0.3,
                metalness: 0.05

            });

            this.el.appendChild(step);
        }
    }
});


// 4. DREAM CLOUDS

AFRAME.registerComponent("dream-cloud", {

    schema: {
        color: { type: "color", default: "#FFFFFF" }
    },

    init: function () {

        const cloudParts = [

            { x: -1.5, y: 0, z: 0, radius: 1 },
            { x: -0.5, y: 0.5, z: 0, radius: 1.3 },
            { x: 0.7, y: 0.7, z: 0, radius: 1.5 },
            { x: 1.8, y: 0, z: 0, radius: 1 },
            { x: 0, y: -0.3, z: 0.7, radius: 0.9 }

        ];

        cloudParts.forEach(part => {

            const sphere = document.createElement("a-sphere");

            sphere.setAttribute("position", {

                x: part.x,
                y: part.y,
                z: part.z

            });

            sphere.setAttribute("radius", part.radius);

            sphere.setAttribute(
                "color",
                this.data.color
            );

            sphere.setAttribute("material", {

                roughness: 1,
                metalness: 0

            });

            this.el.appendChild(sphere);

        });
    }
});


// 5. SURREAL GLOWING CRYSTALS

AFRAME.registerComponent("dream-crystal", {

    schema: {

        radius: { type: "number", default: 0.8 },

        color1: { type: "color", default: "#7DF9FF" },

        color2: { type: "color", default: "#C77DFF" }

    },

    init: function () {

        const radius = this.data.radius;

        this.firstColor = new THREE.Color(this.data.color1);

        this.secondColor = new THREE.Color(this.data.color2);

        // Main crystal geometry

        const geometry = new THREE.OctahedronGeometry(
            radius,
            0
        );

        const material = new THREE.MeshStandardMaterial({

            color: this.firstColor,

            emissive: this.firstColor,

            emissiveIntensity: 0.75,

            roughness: 0.12,

            metalness: 0.15,

            flatShading: true

        });

        this.crystal = new THREE.Mesh(
            geometry,
            material
        );

        // Make the crystal taller and sharper

        this.crystal.scale.set(0.7, 1.6, 0.7);

        this.el.setObject3D(
            "crystal",
            this.crystal
        );

        // Bright crystal edges

        const edgeGeometry = new THREE.EdgesGeometry(
            geometry
        );

        const edgeMaterial = new THREE.LineBasicMaterial({

            color: "#FFFFFF",

            transparent: true,

            opacity: 0.7

        });

        const edges = new THREE.LineSegments(
            edgeGeometry,
            edgeMaterial
        );

        this.crystal.add(edges);

        // Soft magical glow

        const glowMaterial = new THREE.SpriteMaterial({

            map: createGlowTexture(),

            color: this.firstColor,

            transparent: true,

            opacity: 0.4,

            depthWrite: false,

            blending: THREE.AdditiveBlending

        });

        this.glow = new THREE.Sprite(glowMaterial);

        this.glow.scale.set(
            radius * 5,
            radius * 5,
            1
        );

        this.el.setObject3D("glow", this.glow);

        // Floating golden halo

        const ringGeometry = new THREE.TorusGeometry(
            radius * 1.5,
            0.018,
            8,
            64
        );

        const ringMaterial = new THREE.MeshBasicMaterial({

            color: "#FFF2D1",

            transparent: true,

            opacity: 0.85

        });

        this.ring = new THREE.Mesh(
            ringGeometry,
            ringMaterial
        );

        this.el.setObject3D("ring", this.ring);

        // Colored light around the crystal

        this.light = new THREE.PointLight(

            this.firstColor,
            1.2,
            6,
            2

        );

        this.el.setObject3D(
            "crystalLight",
            this.light
        );
    },

    tick: function (time) {

        const wave =
            (Math.sin(time * 0.0008) + 1) / 2;

        const color = this.firstColor.clone().lerp(
            this.secondColor,
            wave
        );

        // Shifting crystal color

        this.crystal.material.color.copy(color);

        this.crystal.material.emissive.copy(color);

        this.crystal.material.emissiveIntensity =
            0.6 + wave * 0.5;

        // Crystal rotation

        this.crystal.rotation.y = time * 0.0005;

        this.crystal.rotation.z =
            Math.sin(time * 0.0004) * 0.3;

        // Pulsating glow

        this.glow.material.color.copy(color);

        this.glow.material.opacity =
            0.3 + wave * 0.25;

        // Moving halo

        this.ring.rotation.x =
            Math.PI / 2 + Math.sin(time * 0.0005) * 0.5;

        this.ring.rotation.y = time * 0.0003;

        // Matching environmental light

        this.light.color.copy(color);

        this.light.intensity =
            0.8 + wave * 0.5;
    }
});


// 6. SOUND CONTROLS

document.addEventListener("DOMContentLoaded", function () {

    const soundButton = document.getElementById(
        "soundButton"
    );

    const scene = document.querySelector("a-scene");

    let soundEnabled = false;

    const sounds = [

        "backgroundMusic",
        "windAudio",
        "crystalAudio",
        "portalAudio"

    ];

    function enableButton() {
        soundButton.disabled = false;
    }

    if (scene.hasLoaded) {

        enableButton();

    } else {

        scene.addEventListener(
            "loaded",
            enableButton,
            { once: true }
        );
    }

    soundButton.addEventListener("click", function () {

        soundEnabled = !soundEnabled;

        sounds.forEach(function (id) {

            const entity = document.getElementById(id);

            if (entity && entity.components.sound) {

                if (soundEnabled) {

                    entity.components.sound.playSound();

                } else {

                    entity.components.sound.pauseSound();

                }
            }
        });

        soundButton.textContent = soundEnabled
            ? "♫ Sound On"
            : "♫ Enable Sound";

        soundButton.classList.toggle(
            "active",
            soundEnabled
        );

        soundButton.setAttribute(
            "aria-pressed",
            soundEnabled
        );
    });
});
