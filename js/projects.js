/**
 * ============================================================================
 * HUU KHANG PORTFOLIO DATA (2026)
 * ============================================================================
 * How to replace placeholders with your real images & videos:
 * 1. Drop image/video files directly into the matching `assets/...` path shown
 *    below (or change `cover` / `slides` paths in this file).
 * 2. Refresh `index.html` - loaded images/videos automatically hide the
 *    placeholder overlay!
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Huu Khang",
    shortName: "Khang",
    role: "Graphic Designer / 3D Artist",
    tagline: "I create stuff, I make it look good,\nor at least not too bad.",
    location: "Ho Chi Minh City, Vietnam",
    email: "khangph3102@gmail.com",
    artstation: "https://huukhang.artstation.com/",
    instagram: "https://www.instagram.com/hwkhang3102",
    facebook: "https://www.facebook.com/phung.huukhang"
  },

  toolIcons: {
    "3ds Max": { icon: "assets/icons/3dsmax.jpg", theme: "light" },
    "ZBrush": { icon: "assets/icons/zbrush.svg", theme: "light" },
    "Blender": { icon: "assets/icons/blender.svg", theme: "light" },
    "Substance Painter": { icon: "assets/icons/substance.svg", theme: "light" },
    "RizomUV": { icon: "assets/icons/rizomuv.png", theme: "light" },
    "Marmoset Toolbag": { icon: "assets/icons/marmoset.png", theme: "light" },
    "Photoshop": { icon: "assets/icons/photoshop.svg", theme: "light" },
    "After Effects": { icon: "assets/icons/aftereffects.svg", theme: "light" },
    "tyFlow": { icon: "assets/icons/tyflow.png", theme: "light" },
    "Nuke": { icon: "assets/icons/nuke.svg", theme: "dark" },
    "DaVinci Resolve": { icon: "assets/icons/davinci.svg", theme: "light" },
    "V-Ray": { icon: "assets/icons/vray.svg", theme: "light" },
    "Krita": { icon: "assets/icons/krita.svg", theme: "light" },
    "Premiere Pro": { icon: "assets/icons/premiere.svg", theme: "light" },
    "Maya": { icon: "assets/icons/maya.jpg", theme: "light" }
  },

  /* 3x3 Software Grid: 6 3D tools (rows 1-2) + 2 2D/Video tools + 1 reserved slot */
  software: [
    {
      id: "3dsmax",
      name: "3ds Max",
      role: "3D Modeling, Rigging & Animation",
      icon: "assets/icons/3dsmax.jpg",
      group: "3d"
    },
    {
      id: "zbrush",
      name: "ZBrush",
      role: "Digital Sculpting & Character Detail",
      icon: "assets/icons/zbrush.svg",
      group: "3d"
    },
    {
      id: "blender",
      name: "Blender",
      role: "3D Modeling, Lookdev & Rendering",
      icon: "assets/icons/blender.svg",
      group: "3d"
    },
    {
      id: "substance",
      name: "Substance Painter",
      role: "PBR Texturing & Materials",
      icon: "assets/icons/substance.svg",
      group: "3d"
    },
    {
      id: "rizomuv",
      name: "RizomUV",
      role: "UV Unwrapping & Packing",
      icon: "assets/icons/rizomuv.png",
      group: "3d"
    },
    {
      id: "marmoset",
      name: "Marmoset Toolbag",
      role: "Baking & Real-time Presentation",
      icon: "assets/icons/marmoset.png",
      group: "3d"
    },
    {
      id: "photoshop",
      name: "Photoshop",
      role: "2D Illustration & Key Visuals",
      icon: "assets/icons/photoshop.svg",
      group: "2d",
      rowBreak: true
    },
    {
      id: "aftereffects",
      name: "After Effects",
      role: "Video Motion, Comp & Ads",
      icon: "assets/icons/aftereffects.svg",
      group: "2d",
      rowBreak: true
    },
    {
      id: "reserved",
      name: "And More",
      role: "Maya, Nuke, V-Ray, DaVinci Resolve, tyFlow",
      placeholder: true,
      rowBreak: true
    }
  ],

  /* 3 Bento Category Tiles (3D Art wide + 2D Illustration & Video side-by-side) */
  categories: [
    {
      id: "3d",
      title: "3D Art",
      subtitle: "Characters, Creatures & Stylized Scenes",
      cover: "assets/covers/3d-art.webp",
      placeholderStyle: "3d-creature",
      wide: true,
      align: "right"
    },
    {
      id: "illustration",
      title: "2D Illustration",
      subtitle: "Digital Painting, Environments & Stories",
      cover: "assets/covers/2d-illustration.jpg",
      placeholderStyle: "illustration-valley",
      wide: false,
      align: "center"
    },
    {
      id: "video",
      title: "Video",
      subtitle: "3D Animation, E-commerce & Other Works",
      cover: "assets/3d/mom-machine-of-mementos/video-poster-01.jpg",
      previewVideo: "assets/video/mom-machine-of-mementos-01.mov",
      placeholderStyle: "indigo-tile",
      wide: false,
      align: "center"
    }
  ],

  /* Complete Project Archive (39 Synced ArtStation projects + 1 NDA commercial video showcase) */
  projects: [
      {
            "id": "vertigo-rift",
            "title": "Vertigo Rift - The Chase",
            "year": "2026",
            "categories": [
                  "3d",
                  "video"
            ],
            "featured": true,
            "cover": "assets/3d/vertigo-rift/cover.jpg",
            "description": "A 3D challenge entry featuring a stylized desert chase scene with custom vehicle & robot texturing, tyFlow terrain/vehicle simulation, and Nuke compositing.",
            "tools": [
                  "3ds Max",
                  "Blender",
                  "ZBrush",
                  "Substance Painter",
                  "tyFlow",
                  "Nuke",
                  "DaVinci Resolve"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/6vvmQW",
            "slides": [
                  {
                        "type": "video",
                        "label": "Vertigo Rift - The Chase",
                        "src": "assets/video/vertigo-rift-01.mov",
                        "caption": "Vertigo Rift - The Chase (Final Animation).",
                        "poster": "assets/3d/vertigo-rift/video-poster-01.jpg"
                  },
                  {
                        "type": "image",
                        "label": "Car Texturing",
                        "src": "assets/3d/vertigo-rift/img-01.jpg",
                        "caption": "Car Texturing"
                  },
                  {
                        "type": "image",
                        "label": "Robot Texturing",
                        "src": "assets/3d/vertigo-rift/img-02.jpg",
                        "caption": "Robot Texturing"
                  },
                  {
                        "type": "image",
                        "label": "Nuke Compositing",
                        "src": "assets/3d/vertigo-rift/img-03.jpg",
                        "caption": "Nuke Compositing, I comped in the laser shot effects, smoke, atmosphere and a little sparks when the car impacts."
                  },
                  {
                        "type": "image",
                        "label": "Tyflow Terrain",
                        "src": "assets/3d/vertigo-rift/img-04.jpg",
                        "caption": "Tyflow Terrain"
                  },
                  {
                        "type": "video",
                        "label": "Passes",
                        "src": "assets/video/vertigo-rift-02.mp4",
                        "caption": "Passes & Breakdown (3D Viewport, Base Render, Comp + Grade, FX).",
                        "poster": "assets/3d/vertigo-rift/video-poster-02.jpg"
                  },
                  {
                        "type": "video",
                        "label": "tyFlow Vehicle Test",
                        "src": "assets/video/vertigo-rift-03.mp4",
                        "caption": "tyFlow / tyVehicle simulation test.",
                        "poster": "assets/3d/vertigo-rift/video-poster-03.jpg"
                  }
            ]
      },
      {
            "id": "mom-machine-of-mementos",
            "title": "M.O.M  (Machine of Mementos)",
            "year": "2026",
            "categories": [
                  "3d",
                  "video"
            ],
            "featured": true,
            "cover": "assets/3d/mom-machine-of-mementos/cover.webp",
            "description": "A tiny robot makes a massive discovery. M.O.M (Machine of Mementos) short animation",
            "tools": [
                  "3ds Max",
                  "V-Ray",
                  "ZBrush",
                  "RizomUV",
                  "Substance Painter",
                  "tyFlow",
                  "Nuke",
                  "DaVinci Resolve",
                  "After Effects"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/eglbPb",
            "slides": [
                  {
                        "type": "video",
                        "label": "M.O.M (Volume ON)",
                        "src": "assets/video/mom-machine-of-mementos-01.mov",
                        "caption": "M.O.M (Machine of Mementos) - Short Animation (Volume ON).",
                        "poster": "assets/3d/mom-machine-of-mementos/video-poster-01.jpg"
                  },
                  {
                        "type": "image",
                        "label": "Key Visual",
                        "src": "assets/3d/mom-machine-of-mementos/img-01.webp",
                        "caption": "M.O.M (Machine of Mementos)"
                  },
                  {
                        "type": "image",
                        "label": "2 robots",
                        "src": "assets/3d/mom-machine-of-mementos/img-02.jpg",
                        "caption": "2 robots"
                  },
                  {
                        "type": "image",
                        "label": "Draft 1",
                        "src": "assets/3d/mom-machine-of-mementos/img-03.jpg",
                        "caption": "Draft 1"
                  },
                  {
                        "type": "image",
                        "label": "Draft 2",
                        "src": "assets/3d/mom-machine-of-mementos/img-04.webp",
                        "caption": "Draft 2"
                  },
                  {
                        "type": "video",
                        "label": "Big bot Biped Rig",
                        "src": "assets/video/mom-machine-of-mementos-02.mp4",
                        "caption": "Big bot Biped Rig",
                        "poster": "assets/3d/mom-machine-of-mementos/video-poster-02.jpg"
                  },
                  {
                        "type": "image",
                        "label": "Bot Texture",
                        "src": "assets/3d/mom-machine-of-mementos/img-05.jpg",
                        "caption": "Bot Texture"
                  },
                  {
                        "type": "video",
                        "label": "Small bot Biped Rig",
                        "src": "assets/video/mom-machine-of-mementos-03.mp4",
                        "caption": "Small bot Biped Rig",
                        "poster": "assets/3d/mom-machine-of-mementos/video-poster-03.jpg"
                  },
                  {
                        "type": "video",
                        "label": "Viewport",
                        "src": "assets/video/mom-machine-of-mementos-04.mp4",
                        "caption": "Viewport",
                        "poster": "assets/3d/mom-machine-of-mementos/video-poster-04.jpg"
                  },
                  {
                        "type": "video",
                        "label": "Big bot Viewport",
                        "src": "assets/video/mom-machine-of-mementos-05.mp4",
                        "caption": "Big bot viewport animation preview.",
                        "poster": "assets/3d/mom-machine-of-mementos/video-poster-05.jpg"
                  },
                  {
                        "type": "video",
                        "label": "Tyflow Scatter",
                        "src": "assets/video/mom-machine-of-mementos-06.mp4",
                        "caption": "Tyflow scatter setup + TyWind Force",
                        "poster": "assets/3d/mom-machine-of-mementos/video-poster-06.jpg"
                  },
                  {
                        "type": "video",
                        "label": "Small bot screen",
                        "src": "assets/video/mom-machine-of-mementos-07.mp4",
                        "caption": "Small bot screen",
                        "poster": "assets/3d/mom-machine-of-mementos/video-poster-07.jpg"
                  },
                  {
                        "type": "video",
                        "label": "Nuke Compositing",
                        "src": "assets/video/mom-machine-of-mementos-08.mp4",
                        "caption": "Nuke Compositing",
                        "poster": "assets/3d/mom-machine-of-mementos/video-poster-08.jpg"
                  },
                  {
                        "type": "video",
                        "label": "Color Grade + Edit",
                        "src": "assets/video/mom-machine-of-mementos-09.mp4",
                        "caption": "Color Grade + Edit Video",
                        "poster": "assets/3d/mom-machine-of-mementos/video-poster-09.jpg"
                  }
            ]
      },
      {
            "id": "veyn-the-soulbound",
            "title": "Veyn the Soulbound",
            "year": "2026",
            "categories": [
                  "3d"
            ],
            "featured": true,
            "cover": "assets/3d/veyn-the-soulbound/cover.jpg",
            "description": "Two creatures on the verge of death, lying next to an ancient tree said to govern the passage of souls. As both cling to life beneath the tree, its roots intertwine with them and exchange their bodies.\n\nThe rabbit awakens inside the monster, gaining the strength it never had. The beast lives as a rabbit, finally free from the fear it used to create. Neither sees the exchange as a curse, they have both gained something they wanted.\n\nTheir souls remain linked through their eyes. They now share senses, whatever the rabbit body sees, the beast perceives through their shared soul. When the rabbit’s eyes glow, the beast moves with perfect instinct, reacting to threats intuitively, as one.\n\nBut the rabbit soon learns that the beast has something feared by the entire nation - and someone tried to take it. The rabbit then wants to discover why. It believes the answer could reveal the truth behind the monster's verge of death.\n\nTogether, the pair begin hunting down those responsible, while the rabbit slowly becomes willing to destroy anyone standing between it and the truth.\n\nThey are Veyn - two bodies, one entity, one single will.",
            "tools": [
                  "3ds Max",
                  "ZBrush",
                  "RizomUV",
                  "Substance Painter",
                  "Marmoset Toolbag",
                  "Krita"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/ndYGD1",
            "slides": [
                  {
                        "type": "image",
                        "label": "Veyn",
                        "src": "assets/3d/veyn-the-soulbound/img-01.webp",
                        "caption": "Veyn"
                  },
                  {
                        "type": "image",
                        "label": "Clay render",
                        "src": "assets/3d/veyn-the-soulbound/img-02.webp",
                        "caption": "Clay render"
                  },
                  {
                        "type": "image",
                        "label": "Marmoset View",
                        "src": "assets/3d/veyn-the-soulbound/img-03.webp",
                        "caption": "Marmoset View"
                  }
            ]
      },
      {
            "id": "ava-3d-character",
            "title": "Ava 3D Character",
            "year": "2026",
            "categories": [
                  "3d"
            ],
            "featured": true,
            "isNsfw": true,
            "cover": "assets/3d/ava-3d-character/thumb.jpg",
            "description": "Real-time 3D sci-fi female character WIP (Ava) - sculpted in ZBrush, retopologized cleanly at 50,330 Tris (full body with internal parts) and 34,776 Tris (head with suit) in 3ds Max, with XGen hair cards from Maya, PBR textures painted in Substance Painter & Photoshop, and lookdev rendered in Marmoset Toolbag. Marked as Mature Content because it includes human anatomical modeling and skin/UV textures.",
            "tools": [
                  "3ds Max",
                  "ZBrush",
                  "Maya",
                  "Marmoset Toolbag",
                  "Substance Painter",
                  "Photoshop"
            ],
            "slides": [
                  {
                        "type": "image",
                        "label": "AVA WIP",
                        "src": "assets/3d/ava-3d-character/16-ava-wip.jpg",
                        "caption": "Work-in-progress full character presentation."
                  },
                  {
                        "type": "image",
                        "label": "ZBrush Sculpt",
                        "src": "assets/3d/ava-3d-character/01-zbrush-sculpt.jpg",
                        "caption": "Full-body ZBrush sculpt exploring proportions, anatomy, and ponytail silhouette."
                  },
                  {
                        "type": "image",
                        "label": "Hair Option 2",
                        "src": "assets/3d/ava-3d-character/02-hair-option-2.jpg",
                        "caption": "Alternative loose hairstyle sculpt study in ZBrush."
                  },
                  {
                        "type": "image",
                        "label": "XGen Hair Cards",
                        "src": "assets/3d/ava-3d-character/03-xgen-hair-cards.jpg",
                        "caption": "Hair strand clump textures generated with Autodesk Maya XGen for real-time hair cards."
                  },
                  {
                        "type": "image",
                        "label": "Wireframe 1",
                        "src": "assets/3d/ava-3d-character/04-wireframe-1.jpg",
                        "caption": "Full-body front & side wireframe silhouettes in 3ds Max (50,330 Tris with internal parts)."
                  },
                  {
                        "type": "image",
                        "label": "Wireframe 2",
                        "src": "assets/3d/ava-3d-character/05-wireframe-2.jpg",
                        "caption": "Shoulder, arm & hand edge-flow wireframe close-up in 3ds Max (50,330 Tris)."
                  },
                  {
                        "type": "image",
                        "label": "Wireframe 3",
                        "src": "assets/3d/ava-3d-character/06-wireframe-3.jpg",
                        "caption": "Back & three-quarter body wireframe turnaround in 3ds Max (50,330 Tris)."
                  },
                  {
                        "type": "image",
                        "label": "Wireframe 4",
                        "src": "assets/3d/ava-3d-character/17-wireframe-4.jpg",
                        "caption": "Close-up facial, collarbone & hair-card wireframe topology (50,330 Tris)."
                  },
                  {
                        "type": "image",
                        "label": "Wireframe 5 (Suit)",
                        "src": "assets/3d/ava-3d-character/18-wireframe-5-suit.jpg",
                        "caption": "Head with armored sci-fi spacesuit wireframe topology in 3ds Max (34,776 Tris)."
                  },
                  {
                        "type": "image",
                        "label": "UV & Albedo (Body)",
                        "src": "assets/3d/ava-3d-character/07-uv-albedo-ava.jpg",
                        "caption": "Packed UV layout and albedo texture map for character anatomy & skin."
                  },
                  {
                        "type": "image",
                        "label": "UV & Albedo (Suit)",
                        "src": "assets/3d/ava-3d-character/08-uv-albedo-suit.jpg",
                        "caption": "Packed UV layout and albedo texture map for the sci-fi spacesuit."
                  },
                  {
                        "type": "image",
                        "label": "Hair Cards Pass",
                        "src": "assets/3d/ava-3d-character/10-hair-cards-pass.jpg",
                        "caption": "Hair card strand clumps & beauty pass strips across varying densities."
                  },
                  {
                        "type": "image",
                        "label": "Face Close-Up",
                        "src": "assets/3d/ava-3d-character/09-closeup.jpg",
                        "caption": "Real-time Marmoset Toolbag close-up showing skin shading, eyes, and XGen hair cards."
                  },
                  {
                        "type": "image",
                        "label": "Body Front",
                        "src": "assets/3d/ava-3d-character/11-front-view.jpg",
                        "caption": "Anatomical base body & surface shading - front view."
                  },
                  {
                        "type": "image",
                        "label": "Body Side",
                        "src": "assets/3d/ava-3d-character/12-side-view.jpg",
                        "caption": "Anatomical base body proportions - side view."
                  },
                  {
                        "type": "image",
                        "label": "Body Back",
                        "src": "assets/3d/ava-3d-character/13-back-view.jpg",
                        "caption": "Anatomical base body & ponytail hair cards - back view."
                  },
                  {
                        "type": "image",
                        "label": "Suit Front",
                        "src": "assets/3d/ava-3d-character/14-suit-front.jpg",
                        "caption": "Armored white sci-fi spacesuit lookdev - front view."
                  },
                  {
                        "type": "image",
                        "label": "Suit Back",
                        "src": "assets/3d/ava-3d-character/15-suit-back.jpg",
                        "caption": "Armored white sci-fi spacesuit lookdev - back view."
                  }
            ]
      },
      {
            "id": "wukong-bull-king-textured",
            "title": "Black Myth: Wukong (Bull King's set) Study",
            "year": "2026",
            "categories": [
                  "3d"
            ],
            "featured": true,
            "cover": "assets/3d/wukong-bull-king-textured/cover.webp",
            "description": "A Study based on Black Myth: Wukong Bull King's Set",
            "tools": [
                  "ZBrush",
                  "3ds Max",
                  "RizomUV",
                  "Substance Painter",
                  "Marmoset Toolbag"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/oJNARB",
            "slides": [
                  {
                        "type": "image",
                        "label": "Image 1",
                        "src": "assets/3d/wukong-bull-king-textured/cover.webp",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 2",
                        "src": "assets/3d/wukong-bull-king-textured/img-02.webp",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 3",
                        "src": "assets/3d/wukong-bull-king-textured/img-03.webp",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 4",
                        "src": "assets/3d/wukong-bull-king-textured/img-04.webp",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 5",
                        "src": "assets/3d/wukong-bull-king-textured/img-05.webp",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 6",
                        "src": "assets/3d/wukong-bull-king-textured/img-06.webp",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 7",
                        "src": "assets/3d/wukong-bull-king-textured/img-07.webp",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 8",
                        "src": "assets/3d/wukong-bull-king-textured/img-08.webp",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 9",
                        "src": "assets/3d/wukong-bull-king-textured/img-09.webp",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 10",
                        "src": "assets/3d/wukong-bull-king-textured/img-10.webp",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 11",
                        "src": "assets/3d/wukong-bull-king-textured/img-11.webp",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 12",
                        "src": "assets/3d/wukong-bull-king-textured/img-12.webp",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 13",
                        "src": "assets/3d/wukong-bull-king-textured/img-13.webp",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 14",
                        "src": "assets/3d/wukong-bull-king-textured/img-14.webp",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 15",
                        "src": "assets/3d/wukong-bull-king-textured/img-15.webp",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 16",
                        "src": "assets/3d/wukong-bull-king-textured/img-16.webp",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 17",
                        "src": "assets/3d/wukong-bull-king-textured/img-17.webp",
                        "caption": ""
                  }
            ]
      },
      {
            "id": "marnoux-anti-mage",
            "title": "Marnoux, the Fractured Anti-Mage",
            "year": "2025",
            "categories": [
                  "3d"
            ],
            "featured": true,
            "cover": "assets/3d/marnoux-anti-mage/thumb.jpg",
            "description": "Full 3D character creation of a hooded, scarred anti-mage clad in layered robes, gold sigils, and floating metallic ribbons.",
            "tools": [
                  "ZBrush",
                  "3ds Max",
                  "Blender",
                  "RizomUV",
                  "Substance Painter"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/JrWYem",
            "slides": [
                  {
                        "type": "image",
                        "label": "Image 1",
                        "src": "assets/3d/marnoux-anti-mage/cover.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Full HD",
                        "src": "assets/3d/marnoux-anti-mage/img-02.jpg",
                        "caption": "Full HD"
                  },
                  {
                        "type": "image",
                        "label": "Clay render",
                        "src": "assets/3d/marnoux-anti-mage/img-03.jpg",
                        "caption": "Clay render"
                  },
                  {
                        "type": "image",
                        "label": "Image 4",
                        "src": "assets/3d/marnoux-anti-mage/img-04.jpg",
                        "caption": ""
                  }
            ]
      },
      {
            "id": "wukong-bull-king-clay",
            "title": "Black Myth: Wukong Study (Bull King's set)",
            "year": "2025",
            "categories": [
                  "3d"
            ],
            "featured": false,
            "cover": "assets/3d/wukong-bull-king-clay/cover.jpg",
            "description": "Here is a study of the character in Black Myth: Wukong from 吴定杨 \nThe original work: https://www.artstation.com/artwork/y4DV8Q\nThis is just the high poly, I'm planning to do low poly and texture as well",
            "tools": [
                  "ZBrush",
                  "Photoshop",
                  "3ds Max"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/a0ONWJ",
            "slides": [
                  {
                        "type": "image",
                        "label": "Image 1",
                        "src": "assets/3d/wukong-bull-king-clay/cover.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 2",
                        "src": "assets/3d/wukong-bull-king-clay/img-02.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 3",
                        "src": "assets/3d/wukong-bull-king-clay/img-03.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 4",
                        "src": "assets/3d/wukong-bull-king-clay/img-04.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 5",
                        "src": "assets/3d/wukong-bull-king-clay/img-05.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 6",
                        "src": "assets/3d/wukong-bull-king-clay/img-06.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 7",
                        "src": "assets/3d/wukong-bull-king-clay/img-07.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 8",
                        "src": "assets/3d/wukong-bull-king-clay/img-08.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 9",
                        "src": "assets/3d/wukong-bull-king-clay/img-09.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 10",
                        "src": "assets/3d/wukong-bull-king-clay/img-10.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 11",
                        "src": "assets/3d/wukong-bull-king-clay/img-11.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 12",
                        "src": "assets/3d/wukong-bull-king-clay/img-12.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 13",
                        "src": "assets/3d/wukong-bull-king-clay/img-13.jpg",
                        "caption": ""
                  }
            ]
      },
      {
            "id": "dark-lord-study",
            "title": "Dark Lord (Study)",
            "year": "2024",
            "categories": [
                  "3d"
            ],
            "featured": false,
            "cover": "assets/3d/dark-lord-study/cover.jpg",
            "description": "This is my Zbrush study from Kevin Cassidy's original work.\nOriginal artwork:\nhttps://www.artstation.com/artwork/8lzByO",
            "tools": [
                  "ZBrush"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/ZllRzx",
            "slides": [
                  {
                        "type": "image",
                        "label": "Dark Lord",
                        "src": "assets/3d/dark-lord-study/cover.jpg",
                        "caption": "Dark Lord"
                  },
                  {
                        "type": "image",
                        "label": "1",
                        "src": "assets/3d/dark-lord-study/img-02.jpg",
                        "caption": "1"
                  },
                  {
                        "type": "image",
                        "label": "2",
                        "src": "assets/3d/dark-lord-study/img-03.jpg",
                        "caption": "2"
                  },
                  {
                        "type": "image",
                        "label": "3",
                        "src": "assets/3d/dark-lord-study/img-04.jpg",
                        "caption": "3"
                  },
                  {
                        "type": "image",
                        "label": "4",
                        "src": "assets/3d/dark-lord-study/img-05.jpg",
                        "caption": "4"
                  },
                  {
                        "type": "image",
                        "label": "5",
                        "src": "assets/3d/dark-lord-study/img-06.jpg",
                        "caption": "5"
                  }
            ]
      },
      {
            "id": "ronaldinho-portrait-wip",
            "title": "Ronaldinho Portrait (WIP)",
            "year": "2024",
            "categories": [
                  "3d"
            ],
            "featured": false,
            "cover": "assets/3d/ronaldinho-portrait-wip/cover.jpg",
            "description": "3D likeness bust sculpt study capturing facial proportions and expression.",
            "tools": [
                  "ZBrush"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/2B9EQg",
            "slides": [
                  {
                        "type": "image",
                        "label": "1",
                        "src": "assets/3d/ronaldinho-portrait-wip/cover.jpg",
                        "caption": "1"
                  },
                  {
                        "type": "image",
                        "label": "2",
                        "src": "assets/3d/ronaldinho-portrait-wip/img-02.jpg",
                        "caption": "2"
                  },
                  {
                        "type": "image",
                        "label": "3",
                        "src": "assets/3d/ronaldinho-portrait-wip/img-03.jpg",
                        "caption": "3"
                  },
                  {
                        "type": "image",
                        "label": "Image 4",
                        "src": "assets/3d/ronaldinho-portrait-wip/img-04.jpg",
                        "caption": ""
                  }
            ]
      },
      {
            "id": "thi",
            "title": "Thi",
            "year": "2024",
            "categories": [
                  "3d"
            ],
            "featured": true,
            "cover": "assets/3d/thi/thumb.jpg",
            "description": "Stylized 3D character & biped pod robot diorama with vibrant surface contrast.",
            "tools": [
                  "Blender",
                  "Substance Painter"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/ZaNXnR",
            "slides": [
                  {
                        "type": "image",
                        "label": "Thi",
                        "src": "assets/3d/thi/cover.jpg",
                        "caption": "Thi"
                  }
            ]
      },
      {
            "id": "yen",
            "title": "Yến",
            "year": "2024",
            "categories": [
                  "3d"
            ],
            "featured": false,
            "cover": "assets/3d/yen/thumb.jpg",
            "description": "Monochrome clay 3D sculpture diorama framed by lotus flowers and flowing traditional fabric.",
            "tools": [
                  "ZBrush",
                  "Blender"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/PX8Br3",
            "slides": [
                  {
                        "type": "image",
                        "label": "Yến",
                        "src": "assets/3d/yen/cover.jpg",
                        "caption": "Yến"
                  }
            ]
      },
      {
            "id": "mai",
            "title": "Mai",
            "year": "2024",
            "categories": [
                  "3d"
            ],
            "featured": false,
            "cover": "assets/3d/mai/thumb.jpg",
            "description": "The 3d work based on the original concept from Maii Maizz",
            "tools": [
                  "ZBrush",
                  "Blender",
                  "Substance Painter"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/LRnBQl",
            "slides": [
                  {
                        "type": "image",
                        "label": "Mai",
                        "src": "assets/3d/mai/cover.jpg",
                        "caption": "Mai"
                  },
                  {
                        "type": "video",
                        "label": "Turntable",
                        "src": "assets/video/mai-01.mp4",
                        "caption": "Mai 3D turntable render.",
                        "poster": "assets/3d/mai/video-poster-01.jpg"
                  }
            ]
      },
      {
            "id": "lonesome-growth",
            "title": "Lonesome Growth",
            "year": "2023",
            "categories": [
                  "illustration"
            ],
            "featured": true,
            "cover": "assets/illustration/lonesome-growth/thumb.jpg",
            "description": "Painterly fantasy landscape of a lone wanderer seated on a cliff watching a beam of light cut across the valley.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/39kJ8D",
            "slides": [
                  {
                        "type": "image",
                        "label": "Lonesome Growth",
                        "src": "assets/illustration/lonesome-growth/cover.jpg",
                        "caption": "Lonesome Growth"
                  }
            ]
      },
      {
            "id": "saigon-rao",
            "title": "Sài Gòn Rao",
            "year": "2023",
            "categories": [
                  "illustration"
            ],
            "featured": true,
            "cover": "assets/illustration/saigon-rao/thumb.jpg",
            "description": "Dynamic Vietnamese street culture illustration & typography poster - an entry for the Adidas competition.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/PXN3Q4",
            "slides": [
                  {
                        "type": "image",
                        "label": "Sài Gòn Rao",
                        "src": "assets/illustration/saigon-rao/cover.jpg",
                        "caption": "Sài Gòn Rao"
                  }
            ]
      },
      {
            "id": "ti-anh-uoc-mo-gi",
            "title": "\"Tí, anh ước mơ gì?\" Book Illustration",
            "year": "2024",
            "categories": [
                  "illustration"
            ],
            "featured": true,
            "cover": "assets/illustration/ti-anh-uoc-mo-gi/thumb.jpg",
            "description": "Tí, anh ước mơ gì? is a illustrastion project of mine, based on my story that I come up with.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/9EKg9y",
            "slides": [
                  {
                        "type": "image",
                        "label": "Image 1",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-01.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Page 2-3",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-02.jpg",
                        "caption": "Page 2-3: Mom and dad's divorce. Tí (older brother) and Tèo (younger brother) had to choose who to live with. Tí had a heart disease"
                  },
                  {
                        "type": "image",
                        "label": "Page 4-5",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-03.jpg",
                        "caption": "Page 4-5: Dad leaves, the brothers live with mom in the new city."
                  },
                  {
                        "type": "image",
                        "label": "Page 6-7",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-04.jpg",
                        "caption": "Page 6-7. Mom died because of a car accident. Tí, who was with his mom that day, luckily survived."
                  },
                  {
                        "type": "image",
                        "label": "Page 8-9",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-05.jpg",
                        "caption": "Page 8-9. Tí sells lottery tickets to raise Tèo. They live with good neighbors who share them food."
                  },
                  {
                        "type": "image",
                        "label": "Page 10-11",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-06.jpg",
                        "caption": "Page 10-11. Tèo is the only thing that cheer up Tí after all those traumas."
                  },
                  {
                        "type": "image",
                        "label": "Page 12-13",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-07.jpg",
                        "caption": "Page 12-13. The kids miss their parents."
                  },
                  {
                        "type": "image",
                        "label": "Page 14-15",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-08.jpg",
                        "caption": "Page 14-15. A spirit god appears, grants the kids a wish for each."
                  },
                  {
                        "type": "image",
                        "label": "Page 16-17",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-09.jpg",
                        "caption": "Page 16-17. Tí wishes they were bound in the spiritual world, the dream, where the two can be together, forever."
                  },
                  {
                        "type": "image",
                        "label": "Page 18-19",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-10.jpg",
                        "caption": "Page 18-19. Dreams of Tèo, food heaven and becoming a doctor to save his brother life."
                  },
                  {
                        "type": "image",
                        "label": "Page 20-21",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-11.jpg",
                        "caption": "Page 20-21. In the dream, Tí's thoughts suddenly flow away, Tí is getting out of the dream."
                  },
                  {
                        "type": "image",
                        "label": "Page 22-23",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-12.jpg",
                        "caption": "Page 22-23. Tí has a heart attack, Tèo take care of Tí"
                  },
                  {
                        "type": "image",
                        "label": "Page 24-25",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-13.jpg",
                        "caption": "Page 24-25. Back in the dream, Tí was so exhausted that he went unconscious even in the dream. Tèo infiltrates in Tí's mind."
                  },
                  {
                        "type": "image",
                        "label": "Page 26-27",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-14.jpg",
                        "caption": "Page 26-27. Tí's image of family tearing apart"
                  },
                  {
                        "type": "image",
                        "label": "Page 27-28",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-15.jpg",
                        "caption": "Page 27-28. Tí's image of mom in that day, regretting, saying that is all his fault."
                  },
                  {
                        "type": "image",
                        "label": "Page 30-31",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-16.jpg",
                        "caption": "Page 30-31. Tí's heart disease getting stronger. Tí lost his will to live."
                  },
                  {
                        "type": "image",
                        "label": "Page 32-33",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-17.jpg",
                        "caption": "Page 32-33. Two brothers on the cliff of life."
                  },
                  {
                        "type": "image",
                        "label": "Page 34-35",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-18.jpg",
                        "caption": "Page 34-35. Tèo finds his brother in the day after, worried he may have a heart attack."
                  },
                  {
                        "type": "image",
                        "label": "Page 36-37",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-19.jpg",
                        "caption": "Page 36-37. The brothers talk. Tí has a stroke."
                  },
                  {
                        "type": "image",
                        "label": "Page 38-39",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-20.jpg",
                        "caption": "Page 38-39. Tèo wishes Tí to wake up again."
                  },
                  {
                        "type": "image",
                        "label": "Page 40-41",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-21.jpg",
                        "caption": "Page 40-41. In the dream, Tèo talks about the big world out there."
                  },
                  {
                        "type": "image",
                        "label": "Page 42-43",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-22.jpg",
                        "caption": "Page 42-43. Tèo askes Tí what is his dream"
                  },
                  {
                        "type": "image",
                        "label": "Page 44-45",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-23.jpg",
                        "caption": "Page 44-45. Tèo brings Tí back to the good old memories, when they were care-free, when life worth living."
                  },
                  {
                        "type": "image",
                        "label": "Page 46-47",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-24.jpg",
                        "caption": "Page 46-47. Tèo pulled Tí back from the PIT OF DESPAIR, building a \"SO WHAT\" bridge so that Tí can overcome any despair in his life."
                  },
                  {
                        "type": "image",
                        "label": "Page 48-49",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-25.jpg",
                        "caption": "Page 48-49. Tèo trades his heart for his brother, living in his spiritual world and be gone in the real world."
                  },
                  {
                        "type": "image",
                        "label": "Page 50-51",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-26.jpg",
                        "caption": "Page 50-51. Tí in the hospital, alive. Tí swears to make his life worth the sacrifice of the brother"
                  },
                  {
                        "type": "image",
                        "label": "Page 52-53",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-27.jpg",
                        "caption": "Page 52-53. Years passed. Tí told Tèo about the places he has been, he know he's living a life."
                  },
                  {
                        "type": "image",
                        "label": "Page 54-55",
                        "src": "assets/illustration/ti-anh-uoc-mo-gi/img-28.jpg",
                        "caption": "Page 54-55. Tí told his wish, Tí wants to live, to dream, today, tomorrow, and the next tomorrows."
                  }
            ]
      },
      {
            "id": "hide-and-seek",
            "title": "Hide and seek (Trốn tìm)",
            "year": "2023",
            "categories": [
                  "illustration"
            ],
            "featured": true,
            "cover": "assets/illustration/hide-and-seek/thumb.jpg",
            "description": "Sunlit Vietnamese neighborhood alley (hẻm) filled with nostalgic childhood warmth and afternoon light.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/aoGYb2",
            "slides": [
                  {
                        "type": "image",
                        "label": "Trốn tìm",
                        "src": "assets/illustration/hide-and-seek/cover.jpg",
                        "caption": "Trốn tìm"
                  }
            ]
      },
      {
            "id": "into-the-trance",
            "title": "Into the trance",
            "year": "2023",
            "categories": [
                  "illustration"
            ],
            "featured": true,
            "cover": "assets/illustration/into-the-trance/thumb.jpg",
            "description": "Atmospheric painting depicting Vietnamese Hầu Đồng spiritual ritual amidst candlelight and crimson silk.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/rJXgPE",
            "slides": [
                  {
                        "type": "image",
                        "label": "Into the trance",
                        "src": "assets/illustration/into-the-trance/cover.jpg",
                        "caption": "Into the trance"
                  }
            ]
      },
      {
            "id": "art-god",
            "title": "Art god",
            "year": "2024",
            "categories": [
                  "illustration"
            ],
            "featured": true,
            "cover": "assets/illustration/art-god/thumb.jpg",
            "description": "Cosmic digital painting accompanied by a step-by-step painting process breakdown.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/Nqagx1",
            "slides": [
                  {
                        "type": "image",
                        "label": "Art god",
                        "src": "assets/illustration/art-god/cover.jpg",
                        "caption": "Art god"
                  },
                  {
                        "type": "image",
                        "label": "Process",
                        "src": "assets/illustration/art-god/img-02.jpg",
                        "caption": "Process"
                  },
                  {
                        "type": "video",
                        "label": "Process",
                        "src": "assets/video/art-god-01.mp4",
                        "caption": "Process (Video clip available on ArtStation.)",
                        "poster": "assets/illustration/art-god/video-poster-01.jpg"
                  }
            ]
      },
      {
            "id": "cat-god-of-prosperity",
            "title": "Cat God of Prosperity",
            "year": "2022",
            "categories": [
                  "illustration"
            ],
            "featured": false,
            "cover": "assets/illustration/cat-god-of-prosperity/thumb.jpg",
            "description": "Cat god brings wellness and money to people\nMore of my work: https://www.instagram.com/hwkhang3102/",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/JeNq3v",
            "slides": [
                  {
                        "type": "image",
                        "label": "Cat God of Prosperity",
                        "src": "assets/illustration/cat-god-of-prosperity/cover.jpg",
                        "caption": "Cat God of Prosperity"
                  }
            ]
      },
      {
            "id": "trung-thu",
            "title": "Trung Thu (Mid-Autumn Festival)",
            "year": "2022",
            "categories": [
                  "illustration"
            ],
            "featured": false,
            "cover": "assets/illustration/trung-thu/cover.jpg",
            "description": "Luminous Mid-Autumn illustration with a giant glowing lion-dance head among golden clouds.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/B342eD",
            "slides": [
                  {
                        "type": "image",
                        "label": "Trung Thu",
                        "src": "assets/illustration/trung-thu/cover.jpg",
                        "caption": "Trung Thu"
                  }
            ]
      },
      {
            "id": "an-va-suki",
            "title": "An và Suki",
            "year": "2022",
            "categories": [
                  "illustration"
            ],
            "featured": false,
            "cover": "assets/illustration/an-va-suki/thumb.jpg",
            "description": "Storybook illustration series featuring a boy and a giant three-eyed fluffy creature.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/b5L6ln",
            "slides": [
                  {
                        "type": "image",
                        "label": "Image 1",
                        "src": "assets/illustration/an-va-suki/cover.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 2",
                        "src": "assets/illustration/an-va-suki/img-02.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 3",
                        "src": "assets/illustration/an-va-suki/img-03.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 4",
                        "src": "assets/illustration/an-va-suki/img-04.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 5",
                        "src": "assets/illustration/an-va-suki/img-05.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 6",
                        "src": "assets/illustration/an-va-suki/img-06.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 7",
                        "src": "assets/illustration/an-va-suki/img-07.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 8",
                        "src": "assets/illustration/an-va-suki/img-08.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 9",
                        "src": "assets/illustration/an-va-suki/img-09.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 10",
                        "src": "assets/illustration/an-va-suki/img-10.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 11",
                        "src": "assets/illustration/an-va-suki/img-11.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 12",
                        "src": "assets/illustration/an-va-suki/img-12.jpg",
                        "caption": ""
                  },
                  {
                        "type": "image",
                        "label": "Image 13",
                        "src": "assets/illustration/an-va-suki/img-13.jpg",
                        "caption": ""
                  }
            ]
      },
      {
            "id": "2024-in-an-eggshell",
            "title": "2024 in an eggshell (Desktop version)",
            "year": "2023",
            "categories": [
                  "illustration"
            ],
            "featured": false,
            "cover": "assets/illustration/2024-in-an-eggshell/thumb.jpg",
            "description": "Year of the Dragon celebratory visual series & desktop wallpaper collection.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/8bPVX6",
            "slides": [
                  {
                        "type": "image",
                        "label": "Cover",
                        "src": "assets/illustration/2024-in-an-eggshell/cover.jpg",
                        "caption": "2024 in an eggshell: Year of the Dragon"
                  },
                  {
                        "type": "image",
                        "label": "Janice in January",
                        "src": "assets/illustration/2024-in-an-eggshell/img-02.jpg",
                        "caption": "Janice in January"
                  },
                  {
                        "type": "image",
                        "label": "Febby in February",
                        "src": "assets/illustration/2024-in-an-eggshell/img-03.jpg",
                        "caption": "Febby in February"
                  },
                  {
                        "type": "image",
                        "label": "Marci in March",
                        "src": "assets/illustration/2024-in-an-eggshell/img-04.jpg",
                        "caption": "Marci in March"
                  },
                  {
                        "type": "image",
                        "label": "Apratus in April",
                        "src": "assets/illustration/2024-in-an-eggshell/img-05.jpg",
                        "caption": "Apratus in April"
                  },
                  {
                        "type": "image",
                        "label": "Maybelle in May",
                        "src": "assets/illustration/2024-in-an-eggshell/img-06.jpg",
                        "caption": "Maybelle in May"
                  },
                  {
                        "type": "image",
                        "label": "Junnie in June",
                        "src": "assets/illustration/2024-in-an-eggshell/img-07.jpg",
                        "caption": "Junnie in June"
                  },
                  {
                        "type": "image",
                        "label": "Julian in July",
                        "src": "assets/illustration/2024-in-an-eggshell/img-08.jpg",
                        "caption": "Julian in July"
                  },
                  {
                        "type": "image",
                        "label": "Augnette in August",
                        "src": "assets/illustration/2024-in-an-eggshell/img-09.jpg",
                        "caption": "Augnette in August"
                  },
                  {
                        "type": "image",
                        "label": "Sebastian in September",
                        "src": "assets/illustration/2024-in-an-eggshell/img-10.jpg",
                        "caption": "Sebastian in September"
                  },
                  {
                        "type": "image",
                        "label": "Octavia in October",
                        "src": "assets/illustration/2024-in-an-eggshell/img-11.jpg",
                        "caption": "Octavia in October"
                  },
                  {
                        "type": "image",
                        "label": "Nova in November",
                        "src": "assets/illustration/2024-in-an-eggshell/img-12.jpg",
                        "caption": "Nova in November"
                  },
                  {
                        "type": "image",
                        "label": "Decimus in December",
                        "src": "assets/illustration/2024-in-an-eggshell/img-13.jpg",
                        "caption": "Decimus in December"
                  }
            ]
      },
      {
            "id": "the-cafe",
            "title": "The Cafe",
            "year": "2022",
            "categories": [
                  "illustration"
            ],
            "featured": false,
            "cover": "assets/illustration/the-cafe/cover.jpg",
            "description": "Stylized urban Vietnamese corner cafe environment study.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/4XBkQ8",
            "slides": [
                  {
                        "type": "image",
                        "label": "The Cafe",
                        "src": "assets/illustration/the-cafe/cover.jpg",
                        "caption": "The Cafe"
                  },
                  {
                        "type": "image",
                        "label": "Close-up",
                        "src": "assets/illustration/the-cafe/img-02.jpg",
                        "caption": "Close-up"
                  }
            ]
      },
      {
            "id": "selling-dragon",
            "title": "Selling Dragon",
            "year": "2022",
            "categories": [
                  "illustration"
            ],
            "featured": false,
            "cover": "assets/illustration/selling-dragon/cover.jpg",
            "description": "Humorous fantasy illustration of a giant purple dragon resting above a camper van with a FOR SALE sign.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/4XRrgq",
            "slides": [
                  {
                        "type": "image",
                        "label": "Selling Dragon",
                        "src": "assets/illustration/selling-dragon/cover.jpg",
                        "caption": "Selling Dragon"
                  },
                  {
                        "type": "image",
                        "label": "Initial Sketch",
                        "src": "assets/illustration/selling-dragon/img-02.jpg",
                        "caption": "Initial Sketch"
                  }
            ]
      },
      {
            "id": "cat-attack",
            "title": "Cat attack",
            "year": "2024",
            "categories": [
                  "illustration"
            ],
            "featured": false,
            "cover": "assets/illustration/cat-attack/thumb.jpg",
            "description": "Playful character illustration with expressive exaggeration and pastel swirls.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/393RzE",
            "slides": [
                  {
                        "type": "image",
                        "label": "Cat attack",
                        "src": "assets/illustration/cat-attack/cover.jpg",
                        "caption": "Cat attack"
                  },
                  {
                        "type": "video",
                        "label": "Process",
                        "src": "assets/video/cat-attack-01.mp4",
                        "caption": "Process (Video clip available on ArtStation.)",
                        "poster": "assets/illustration/cat-attack/video-poster-01.jpg"
                  }
            ]
      },
      {
            "id": "ringo",
            "title": "Ringo",
            "year": "2022",
            "categories": [
                  "illustration"
            ],
            "featured": false,
            "cover": "assets/illustration/ringo/thumb.jpg",
            "description": "Ringo uses his power to kill the tree fiend.\nMy instagram: https://www.instagram.com/hwkhang3102/\nMy facebook: https://www.facebook.com/phung.huukhang/",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/3q5bvB",
            "slides": [
                  {
                        "type": "image",
                        "label": "Ringo",
                        "src": "assets/illustration/ringo/cover.jpg",
                        "caption": "Ringo"
                  },
                  {
                        "type": "video",
                        "label": "Process Video",
                        "src": "assets/video/ringo-01.mp4",
                        "caption": "Process Video (Video clip available on ArtStation.)",
                        "poster": "assets/illustration/ringo/video-poster-01.jpg"
                  }
            ]
      },
      {
            "id": "lol-10th-birthday",
            "title": "Lol 10th Birthday",
            "year": "2022",
            "categories": [
                  "illustration"
            ],
            "featured": false,
            "cover": "assets/illustration/lol-10th-birthday/thumb.jpg",
            "description": "An artwork I did for an event \"Tinh tú tài ba\" for League of Legends's 10th birthday\n#ThapKyHuyenThoai",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/xY6EGX",
            "slides": [
                  {
                        "type": "image",
                        "label": "Lol 10th Birthday",
                        "src": "assets/illustration/lol-10th-birthday/cover.jpg",
                        "caption": "Lol 10th Birthday"
                  },
                  {
                        "type": "image",
                        "label": "Process 1",
                        "src": "assets/illustration/lol-10th-birthday/img-02.jpg",
                        "caption": "Process 1"
                  },
                  {
                        "type": "image",
                        "label": "Process 2",
                        "src": "assets/illustration/lol-10th-birthday/img-03.jpg",
                        "caption": "Process 2"
                  },
                  {
                        "type": "image",
                        "label": "Process 3",
                        "src": "assets/illustration/lol-10th-birthday/img-04.jpg",
                        "caption": "Process 3"
                  }
            ]
      },
      {
            "id": "emoji-fusion-w8",
            "title": "Emoji Fusion Challenge Week 8",
            "year": "2023",
            "categories": [
                  "illustration"
            ],
            "featured": false,
            "cover": "assets/illustration/emoji-fusion-w8/cover.jpg",
            "description": "Snowy forest boss battle illustration from the Emoji Fusion Challenge series.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/m8gqo9",
            "slides": [
                  {
                        "type": "image",
                        "label": "Lantern Basher",
                        "src": "assets/illustration/emoji-fusion-w8/cover.jpg",
                        "caption": "Lantern Basher"
                  }
            ]
      },
      {
            "id": "emoji-fusion-w7",
            "title": "Emoji Fusion Challenge Week 7",
            "year": "2023",
            "categories": [
                  "illustration"
            ],
            "featured": false,
            "cover": "assets/illustration/emoji-fusion-w7/thumb.jpg",
            "description": "Dark fantasy creature concept painting.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/1xanQ3",
            "slides": [
                  {
                        "type": "image",
                        "label": "Cookie-powered Staff",
                        "src": "assets/illustration/emoji-fusion-w7/cover.jpg",
                        "caption": "Cookie-powered Staff"
                  }
            ]
      },
      {
            "id": "emoji-fusion-w6",
            "title": "Emoji Fusion Challenge Week 6",
            "year": "2023",
            "categories": [
                  "illustration"
            ],
            "featured": false,
            "cover": "assets/illustration/emoji-fusion-w6/cover.jpg",
            "description": "Overhead cozy woodland scene.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/xDwzRm",
            "slides": [
                  {
                        "type": "image",
                        "label": "Flamii the flame",
                        "src": "assets/illustration/emoji-fusion-w6/cover.jpg",
                        "caption": "Flamii the flame"
                  }
            ]
      },
      {
            "id": "emoji-fusion-w4",
            "title": "Emoji Fusion Challenge Week 4",
            "year": "2023",
            "categories": [
                  "illustration"
            ],
            "featured": false,
            "cover": "assets/illustration/emoji-fusion-w4/cover.jpg",
            "description": "Weightless stylized sky illustration.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/rJBR4G",
            "slides": [
                  {
                        "type": "image",
                        "label": "Artwork",
                        "src": "assets/illustration/emoji-fusion-w4/cover.jpg",
                        "caption": "Law of universal non-gravitation"
                  }
            ]
      },
      {
            "id": "emoji-fusion-w3",
            "title": "Emoji Fusion Challenge Week 3",
            "year": "2023",
            "categories": [
                  "illustration"
            ],
            "featured": false,
            "cover": "assets/illustration/emoji-fusion-w3/cover.jpg",
            "description": "Sun-headed lightning wizard character design.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/qeBA3R",
            "slides": [
                  {
                        "type": "image",
                        "label": "Sun Spirit",
                        "src": "assets/illustration/emoji-fusion-w3/cover.jpg",
                        "caption": "Sun Spirit"
                  }
            ]
      },
      {
            "id": "emoji-fusion-w2",
            "title": "Emoji Fusion Challenge Week 2",
            "year": "2023",
            "categories": [
                  "illustration"
            ],
            "featured": false,
            "cover": "assets/illustration/emoji-fusion-w2/cover.jpg",
            "description": "Spectral armored rider in moody teal palette.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/Ala9DX",
            "slides": [
                  {
                        "type": "image",
                        "label": "Mist Knight",
                        "src": "assets/illustration/emoji-fusion-w2/cover.jpg",
                        "caption": "Mist Knight"
                  }
            ]
      },
      {
            "id": "emoji-fusion-w1",
            "title": "Emoii Fusion Challenge Week 1",
            "year": "2023",
            "categories": [
                  "illustration"
            ],
            "featured": false,
            "cover": "assets/illustration/emoji-fusion-w1/cover.jpg",
            "description": "Anthropomorphic fox warrior illustration.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/OGJykv",
            "slides": [
                  {
                        "type": "image",
                        "label": "Foxy",
                        "src": "assets/illustration/emoji-fusion-w1/cover.jpg",
                        "caption": "Foxy"
                  }
            ]
      },
      {
            "id": "portrait-study-bw",
            "title": "Portrait Study",
            "year": "2023",
            "categories": [
                  "illustration"
            ],
            "featured": false,
            "cover": "assets/illustration/portrait-study-bw/thumb.jpg",
            "description": "Greyscale value & lighting portrait study.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/m806a8",
            "slides": [
                  {
                        "type": "image",
                        "label": "2 hours of Study",
                        "src": "assets/illustration/portrait-study-bw/cover.jpg",
                        "caption": "2 hours of Study"
                  }
            ]
      },
      {
            "id": "study-rim-light",
            "title": "Study",
            "year": "2022",
            "categories": [
                  "illustration"
            ],
            "featured": false,
            "cover": "assets/illustration/study-rim-light/thumb.jpg",
            "description": "Blue and pink color-light portrait study.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/Pe0vG4",
            "slides": [
                  {
                        "type": "image",
                        "label": "Study",
                        "src": "assets/illustration/study-rim-light/cover.jpg",
                        "caption": "Study"
                  },
                  {
                        "type": "image",
                        "label": "Process 1",
                        "src": "assets/illustration/study-rim-light/img-02.jpg",
                        "caption": "Process 1"
                  },
                  {
                        "type": "image",
                        "label": "Process 2",
                        "src": "assets/illustration/study-rim-light/img-03.jpg",
                        "caption": "Process 2"
                  },
                  {
                        "type": "image",
                        "label": "Process 3",
                        "src": "assets/illustration/study-rim-light/img-04.jpg",
                        "caption": "Process 3"
                  }
            ]
      },
      {
            "id": "portrait-study-bearded",
            "title": "Portrait Study",
            "year": "2022",
            "categories": [
                  "illustration"
            ],
            "featured": false,
            "cover": "assets/illustration/portrait-study-bearded/thumb.jpg",
            "description": "A study I did from a reference on Reddit\nReddit source: https://www.reddit.com/r/redditgetsdrawn/comments/nwm8vw/this_is_my_friend/",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/14QWO2",
            "slides": [
                  {
                        "type": "image",
                        "label": "Portrait Study",
                        "src": "assets/illustration/portrait-study-bearded/cover.jpg",
                        "caption": "Portrait Study"
                  }
            ]
      },
      {
            "id": "speedpaint-portrait",
            "title": "Speedpaint Portrait",
            "year": "2022",
            "categories": [
                  "illustration"
            ],
            "featured": false,
            "cover": "assets/illustration/speedpaint-portrait/thumb.jpg",
            "description": "Loose brushwork study with warm rim light.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/b5v1an",
            "slides": [
                  {
                        "type": "image",
                        "label": "Portrait Study Speedpaint",
                        "src": "assets/illustration/speedpaint-portrait/cover.jpg",
                        "caption": "Portrait Study Speedpaint"
                  }
            ]
      },
      {
            "id": "portrait-study-plaster",
            "title": "Portrait Study",
            "year": "2022",
            "categories": [
                  "illustration"
            ],
            "featured": false,
            "cover": "assets/illustration/portrait-study-plaster/thumb.jpg",
            "description": "Classical sculpture form and color temperature study.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/zDq5BL",
            "slides": [
                  {
                        "type": "image",
                        "label": "Portrait Study",
                        "src": "assets/illustration/portrait-study-plaster/cover.jpg",
                        "caption": "Portrait Study"
                  }
            ]
      },
      {
            "id": "study-medic",
            "title": "Study",
            "year": "2021",
            "categories": [
                  "illustration"
            ],
            "featured": false,
            "cover": "assets/illustration/study-medic/thumb.jpg",
            "description": "Stylized character portrait fan study.",
            "tools": [
                  "Photoshop"
            ],
            "artstationUrl": "https://huukhang.artstation.com/projects/3qE9nE",
            "slides": [
                  {
                        "type": "image",
                        "label": "Study",
                        "src": "assets/illustration/study-medic/cover.jpg",
                        "caption": "Moby Francke's TF2 Medic Study"
                  }
            ]
      },
      {
            "id": "ecommerce-videos",
            "title": "E-commerce",
            "year": "2026",
            "categories": [
                  "video"
            ],
            "featured": false,
            "cover": "assets/video/ecommerce-thumb.jpg",
            "description": "Selected commercial e-commerce product videos and motion advertisements.",
            "tools": [
                  "After Effects",
                  "Premiere Pro",
                  "Photoshop"
            ],
            "slides": [
                  {
                        "type": "video",
                        "label": "Video 1",
                        "src": "assets/video/ecommerce-01.mp4",
                        "poster": "assets/video/ecommerce-01-poster.jpg",
                        "caption": "Video 1"
                  },
                  {
                        "type": "video",
                        "label": "Video 2",
                        "src": "assets/video/ecommerce-02.mp4",
                        "poster": "assets/video/ecommerce-02-poster.jpg",
                        "caption": "Video 2"
                  },
                  {
                        "type": "video",
                        "label": "Video 3",
                        "src": "assets/video/ecommerce-03.mp4",
                        "poster": "assets/video/ecommerce-03-poster.jpg",
                        "caption": "Video 3"
                  },
                  {
                        "type": "video",
                        "label": "Video 4",
                        "src": "assets/video/ecommerce-04.mp4",
                        "poster": "assets/video/ecommerce-04-poster.jpg",
                        "caption": "Video 4"
                  },
                  {
                        "type": "video",
                        "label": "Video 5",
                        "src": "assets/video/ecommerce-05.mp4",
                        "poster": "assets/video/ecommerce-05-poster.jpg",
                        "caption": "Video 5"
                  },
                  {
                        "type": "video",
                        "label": "Video 6",
                        "src": "assets/video/ecommerce-06.mp4",
                        "poster": "assets/video/ecommerce-06-poster.jpg",
                        "caption": "Video 6"
                  },
                  {
                        "type": "video",
                        "label": "Video 7",
                        "src": "assets/video/ecommerce-07.mp4",
                        "poster": "assets/video/ecommerce-07-poster.jpg",
                        "caption": "Video 7"
                  },
                  {
                        "type": "video",
                        "label": "Video 8",
                        "src": "assets/video/ecommerce-08.mp4",
                        "poster": "assets/video/ecommerce-08-poster.jpg",
                        "caption": "Video 8"
                  }
            ]
      },
      {
            "id": "nda-projects",
            "title": "Other Works",
            "year": "2024-2026",
            "categories": [
                  "video"
            ],
            "featured": false,
            "isNda": true,
            "cover": "assets/nda/nda-video-05.jpg",
            "description": "Additional commercial e-commerce product videos (After Effects, Premiere Pro, Photoshop) and Amazon listing visuals (Photoshop) from 2024–2026. Many more client works exist in this archive, but cannot be shown publicly due to NDAs.",
            "tools": [
                  "After Effects",
                  "Premiere Pro",
                  "Photoshop"
            ],
            "slides": [
                  {
                        "type": "image",
                        "label": "Video 01",
                        "src": "assets/nda/nda-video-01.jpg",
                        "caption": "Commercial e-commerce product video (After Effects, Premiere Pro, Photoshop) - currently unavailable to showcase unblurred due to client NDA."
                  },
                  {
                        "type": "image",
                        "label": "Video 02",
                        "src": "assets/nda/nda-video-02.jpg",
                        "caption": "Commercial e-commerce product video (After Effects, Premiere Pro, Photoshop) - currently unavailable to showcase unblurred due to client NDA."
                  },
                  {
                        "type": "image",
                        "label": "Video 03",
                        "src": "assets/nda/nda-video-03.jpg",
                        "caption": "Commercial e-commerce product video (After Effects, Premiere Pro, Photoshop) - currently unavailable to showcase unblurred due to client NDA."
                  },
                  {
                        "type": "image",
                        "label": "Video 04",
                        "src": "assets/nda/nda-video-04.jpg",
                        "caption": "Commercial e-commerce product video (After Effects, Premiere Pro, Photoshop) - currently unavailable to showcase unblurred due to client NDA."
                  },
                  {
                        "type": "image",
                        "label": "Video 05",
                        "src": "assets/nda/nda-video-05.jpg",
                        "caption": "Commercial e-commerce product video (After Effects, Premiere Pro, Photoshop) - currently unavailable to showcase unblurred due to client NDA."
                  },
                  {
                        "type": "image",
                        "label": "Video 06",
                        "src": "assets/nda/nda-video-06.jpg",
                        "caption": "Commercial e-commerce product video (After Effects, Premiere Pro, Photoshop) - currently unavailable to showcase unblurred due to client NDA."
                  },
                  {
                        "type": "image",
                        "label": "Video 07",
                        "src": "assets/nda/nda-video-07.jpg",
                        "caption": "Commercial e-commerce product video (After Effects, Premiere Pro, Photoshop) - currently unavailable to showcase unblurred due to client NDA."
                  },
                  {
                        "type": "image",
                        "label": "Video 08",
                        "src": "assets/nda/nda-video-08.jpg",
                        "caption": "Commercial e-commerce product video (After Effects, Premiere Pro, Photoshop) - currently unavailable to showcase unblurred due to client NDA."
                  },
                  {
                        "type": "image",
                        "label": "Video 09",
                        "src": "assets/nda/nda-video-09.jpg",
                        "caption": "Commercial e-commerce product video (After Effects, Premiere Pro, Photoshop) - currently unavailable to showcase unblurred due to client NDA."
                  },
                  {
                        "type": "image",
                        "label": "Video 10",
                        "src": "assets/nda/nda-video-10.jpg",
                        "caption": "Commercial e-commerce product video (After Effects, Premiere Pro, Photoshop) - currently unavailable to showcase unblurred due to client NDA."
                  },
                  {
                        "type": "image",
                        "label": "Video 11",
                        "src": "assets/nda/nda-video-11.jpg",
                        "caption": "Commercial e-commerce product video (After Effects, Premiere Pro, Photoshop) - currently unavailable to showcase unblurred due to client NDA."
                  },
                  {
                        "type": "image",
                        "label": "Listing 01",
                        "src": "assets/nda/nda-listing-01.jpg",
                        "caption": "Commercial e-commerce listing visual (Photoshop) - currently unavailable to showcase unblurred due to client NDA."
                  },
                  {
                        "type": "image",
                        "label": "Listing 02",
                        "src": "assets/nda/nda-listing-02.jpg",
                        "caption": "Commercial e-commerce listing visual (Photoshop) - currently unavailable to showcase unblurred due to client NDA."
                  },
                  {
                        "type": "image",
                        "label": "Listing 03",
                        "src": "assets/nda/nda-listing-03.jpg",
                        "caption": "Commercial e-commerce listing visual (Photoshop) - currently unavailable to showcase unblurred due to client NDA."
                  },
                  {
                        "type": "image",
                        "label": "Listing 04",
                        "src": "assets/nda/nda-listing-04.jpg",
                        "caption": "Commercial e-commerce listing visual (Photoshop) - currently unavailable to showcase unblurred due to client NDA."
                  },
                  {
                        "type": "image",
                        "label": "Listing 05",
                        "src": "assets/nda/nda-listing-05.jpg",
                        "caption": "Commercial e-commerce listing visual (Photoshop) - currently unavailable to showcase unblurred due to client NDA."
                  },
                  {
                        "type": "image",
                        "label": "Listing 06",
                        "src": "assets/nda/nda-listing-06.jpg",
                        "caption": "Commercial e-commerce listing visual (Photoshop) - currently unavailable to showcase unblurred due to client NDA."
                  },
                  {
                        "type": "image",
                        "label": "Listing 07",
                        "src": "assets/nda/nda-listing-07.jpg",
                        "caption": "Commercial e-commerce listing visual (Photoshop) - currently unavailable to showcase unblurred due to client NDA."
                  },
                  {
                        "type": "image",
                        "label": "Listing 08",
                        "src": "assets/nda/nda-listing-08.jpg",
                        "caption": "Commercial e-commerce listing visual (Photoshop) - currently unavailable to showcase unblurred due to client NDA."
                  }
            ],
            "moreButtonLabel": "... and so on"
      }
]
};
