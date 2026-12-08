// Guide artwork and crops from Figma, in the order of the homepage cards.
// Panel heights refer to the 856 px guide column in the desktop design.
const shortPlans = [
  {
    title: "AI 판타지 드라마",
    gap: 0,
    panels: [
      {"file":"1-1.png","height":1142,"widthPercent":100,"heightPercent":99.94,"leftPercent":0,"topPercent":0.03,"cover":false},
      {"file":"1-2.webp","height":1139,"widthPercent":100,"heightPercent":100.2,"leftPercent":0,"topPercent":-0.23,"cover":false},
      {"file":"1-4.webp","height":1140,"widthPercent":100,"heightPercent":100.12,"leftPercent":0,"topPercent":-0.15,"cover":false,"backdrop":"1-3.png"},
      {"file":"1-5.png","height":1141,"widthPercent":100,"heightPercent":100.03,"leftPercent":0,"topPercent":-0.06,"cover":false},
      {"file":"1-6.png","height":1139,"widthPercent":100,"heightPercent":100.2,"leftPercent":0,"topPercent":-0.23,"cover":false,"backdrop":"1-3.png"},
    ],
  },
  {
    title: "AI 호러 드라마 기획",
    gap: 0,
    panels: [
      {"file":"2-1.webp","height":1143,"widthPercent":100,"heightPercent":99.85,"leftPercent":0,"topPercent":0.16,"cover":false},
      {"file":"2-2.webp","height":1143,"widthPercent":100,"heightPercent":99.85,"leftPercent":0,"topPercent":0.12,"cover":false},
      {"file":"2-3.webp","height":1140,"widthPercent":100,"heightPercent":99.96,"leftPercent":0,"topPercent":0.02,"cover":false},
      {"file":"2-4.webp","height":1133,"widthPercent":100,"heightPercent":100.57,"leftPercent":0,"topPercent":-0.6,"cover":false},
      {"file":"2-5.webp","height":1139,"widthPercent":100,"heightPercent":100.2,"leftPercent":0,"topPercent":-0.23,"cover":false},
    ],
  },
  {
    title: "인스타 릴스",
    gap: 0,
    panels: [
      {"file":"3-1.webp","height":1135,"widthPercent":100,"heightPercent":100.56,"leftPercent":0.03,"topPercent":0.2,"cover":false},
      {"file":"3-2.webp","height":970,"widthPercent":100.02,"heightPercent":117.69,"leftPercent":0.22,"topPercent":-17.73,"cover":false},
      {"file":"3-3.webp","height":1059,"widthPercent":100,"heightPercent":107.77,"leftPercent":-0.01,"topPercent":-7.78,"cover":false},
      {"file":"3-4.webp","height":990,"widthPercent":100,"heightPercent":115.29,"leftPercent":-0.05,"topPercent":-15.25,"cover":false},
      {"file":"3-5.webp","height":976,"widthPercent":100,"heightPercent":116.94,"leftPercent":0,"topPercent":-16.97,"cover":false},
    ],
  },
  {
    title: "인스타 릴스",
    gap: 0,
    panels: [
      {"file":"4-1.webp","height":1073,"widthPercent":100,"heightPercent":104.81,"leftPercent":0.03,"topPercent":0.21,"cover":false},
      {"file":"4-2.webp","height":974,"widthPercent":99.58,"heightPercent":116.68,"leftPercent":0.48,"topPercent":-10.04,"cover":false},
      {"file":"4-3.webp","height":973,"widthPercent":100,"heightPercent":117.3,"leftPercent":0.05,"topPercent":-10.32,"cover":false},
      {"file":"4-4.webp","height":978,"widthPercent":100,"heightPercent":116.7,"leftPercent":0.03,"topPercent":-9.98,"cover":false},
      {"file":"4-5.webp","height":983,"widthPercent":100,"heightPercent":116.11,"leftPercent":-0.04,"topPercent":-10.21,"cover":false},
    ],
  },
  {
    title: "인스타 릴스",
    gap: 0,
    panels: [
      {"file":"5-1.webp","height":1089,"widthPercent":100,"heightPercent":104.81,"leftPercent":0.03,"topPercent":0.21,"cover":false},
      {"file":"5-2.webp","height":1105,"widthPercent":99.58,"heightPercent":102.85,"leftPercent":0.39,"topPercent":-0.02,"cover":false},
      {"file":"5-3.webp","height":1099,"widthPercent":100,"heightPercent":103.85,"leftPercent":0.04,"topPercent":-0.04,"cover":false},
      {"file":"5-4.webp","height":1096,"widthPercent":100,"heightPercent":104.14,"leftPercent":-0.05,"topPercent":0,"cover":false},
      {"file":"5-5.webp","height":1071,"widthPercent":100,"heightPercent":106.57,"leftPercent":0.04,"topPercent":-0.03,"cover":false},
    ],
  },
  {
    title: "자수 와펜 광고 영상",
    gap: 32,
    panels: [
      {"file":"6-1.webp","width":1199,"height":1312},
      {"file":"6-2.webp","width":1199,"height":1312},
      {"file":"6-3.webp","width":1536,"height":1024},
      {"file":"6-4.webp","width":1536,"height":1024},
    ],
  },
  {
    title: "자수 와펜 광고 영상",
    gap: 32,
    panels: [
      {"file":"7-1.webp","width":1536,"height":1024},
      {"file":"7-2.webp","width":1448,"height":1086},
      {"file":"7-3.webp","width":1448,"height":1086},
      {"file":"7-4.webp","width":1447,"height":1087},
    ],
  },
  {
    title: "인스타 릴스",
    gap: 0,
    panels: [
      {"file":"8-1.png","height":1045,"widthPercent":100,"heightPercent":109.22,"leftPercent":0.03,"topPercent":-5.05,"cover":false},
      {"file":"8-2.png","height":1040,"widthPercent":99.58,"heightPercent":109.28,"leftPercent":0.18,"topPercent":-5.43,"cover":false},
      {"file":"8-3.png","height":1049,"widthPercent":100,"heightPercent":108.8,"leftPercent":0,"topPercent":-4.93,"cover":false},
      {"file":"8-4.png","height":1040,"widthPercent":100,"heightPercent":100,"leftPercent":0,"topPercent":0,"cover":true},
      {"file":"8-5.png","height":1040,"widthPercent":100,"heightPercent":109.74,"leftPercent":0,"topPercent":-5.26,"cover":false},
    ],
  },
];
