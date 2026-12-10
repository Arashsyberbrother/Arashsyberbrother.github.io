const config = {
  siteName: "Mrarashdop",
  title: "Mrarashdop",
  description: {
    long: "Mrarashdop — Portfolio and GitHub showcase of Arash Mohammadrezaei (Arashsyberbrother): computational nuclear engineering, reactor physics, physics-informed machine learning, and computer vision.",
    short:
      "Mrarashdop — Interactive 3D portfolio & GitHub showcase of Arash Mohammadrezaei.",
  },
  keywords: [
    "Mrarashdop",
    "Arash Mohammadrezaei",
    "Arashsyberbrother",
    "Computational Nuclear Engineering",
    "Reactor Physics",
    "Point Reactor Kinetics",
    "Neutron Diffusion",
    "Physics-Informed Neural Networks",
    "PINN",
    "Scientific Computing",
    "Python",
    "PyTorch",
    "SciPy",
    "YOLO11",
    "OpenCV",
    "Next.js",
    "Three.js",
  ],
  author: "Arash Mohammadrezaei",
  tagline: "Computational Nuclear Engineering · Reactor Physics · Scientific ML",
  email: "arashrezaii28@gmail.com",
  site: "https://arashsyberbrother.github.io",

  // for github stars button (links to flagship repo, displays live stars)
  githubUsername: "Arashsyberbrother",
  githubRepo: "reactor-point-kinetics-transient-analysis",

  get ogImg() {
    return "/assets/projects-screenshots/github/banner.png";
  },
  portfoliosHere: "https://github.com/Arashsyberbrother",
  social: {
    twitter: "https://github.com/Arashsyberbrother",
    linkedin: "https://github.com/Arashsyberbrother?tab=repositories",
    instagram: "https://github.com/Arashsyberbrother",
    facebook: "https://github.com/Arashsyberbrother",
    github: "https://github.com/Arashsyberbrother",
  },
};

export { config };
