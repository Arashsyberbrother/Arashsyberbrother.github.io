// 24 skills mapped onto the 6x4 interactive 3D mechanical keyboard
export enum SkillNames {
  PYTHON = "python",
  NUMPY = "numpy",
  SCIPY = "scipy",
  PYTORCH = "pytorch",
  MATPLOTLIB = "matplotlib",
  PYTEST = "pytest",
  OPENCV = "opencv",
  JUPYTER = "jupyter",
  FASTAPI = "fastapi",
  CPP = "cpp",
  LATEX = "latex",
  CLAUDE = "claude",
  TS = "ts",
  JS = "js",
  REACT = "react",
  NEXTJS = "nextjs",
  TAILWIND = "tailwind",
  NODEJS = "nodejs",
  LINUX = "linux",
  GIT = "git",
  DOCKER = "docker",
  POSTGRES = "postgres",
  VIM = "vim",
  VSCODE = "vscode",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  keyboardIcon?: string;
  keyboardColor?: string;
  shortcut?: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.PYTHON]: {
    id: 1,
    name: "python",
    label: "Python",
    shortDescription:
      "Primary research language for ODE/PDE solvers, neutronics, and AI pipelines.",
    color: "#3776ab",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    keyboardIcon: "/assets/keyboard/logos/python.svg",
    keyboardColor: "#2b5b84",
  },
  [SkillNames.NUMPY]: {
    id: 2,
    name: "numpy",
    label: "NumPy",
    shortDescription:
      "Vectorized linear algebra and finite-difference grids at the core of every simulation.",
    color: "#4dabcf",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
    keyboardIcon: "/assets/keyboard/logos/numpy.svg",
    keyboardColor: "#013243",
  },
  [SkillNames.SCIPY]: {
    id: 3,
    name: "scipy",
    label: "SciPy",
    shortDescription:
      "Stiff implicit ODE integrators, sparse eigenvalue solvers, and root-finding benchmarks.",
    color: "#0054a6",
    icon: "/assets/keyboard/logos/scipy.svg",
    keyboardIcon: "/assets/keyboard/logos/scipy.svg",
    keyboardColor: "#0054a6",
  },
  [SkillNames.PYTORCH]: {
    id: 4,
    name: "pytorch",
    label: "PyTorch",
    shortDescription:
      "Autograd PDE residuals for Physics-Informed Neural Networks (PINNs) & vision models.",
    color: "#ee4c2c",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
    keyboardIcon: "/assets/keyboard/logos/pytorch.svg",
    keyboardColor: "#d94126",
  },
  [SkillNames.MATPLOTLIB]: {
    id: 5,
    name: "matplotlib",
    label: "Matplotlib",
    shortDescription:
      "Publication-grade reactor flux profiles, transient curves, and convergence error plots.",
    color: "#11557c",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg",
    keyboardIcon: "/assets/keyboard/logos/matplotlib.svg",
    keyboardColor: "#11557c",
  },
  [SkillNames.PYTEST]: {
    id: 6,
    name: "pytest",
    label: "pytest",
    shortDescription:
      "119+ automated verification tests across PRKE, neutron diffusion, and PINN benchmarks.",
    color: "#0a9edc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytest/pytest-original.svg",
    keyboardIcon: "/assets/keyboard/logos/pytest.svg",
    keyboardColor: "#0a84c1",
  },
  [SkillNames.OPENCV]: {
    id: 7,
    name: "opencv",
    label: "OpenCV",
    shortDescription:
      "Perspective rectification, ROI cropping, and preprocessing for Iranian LPR.",
    color: "#5c3ee8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg",
    keyboardIcon: "/assets/keyboard/logos/opencv.svg",
    keyboardColor: "#4c2fd6",
  },
  [SkillNames.JUPYTER]: {
    id: 8,
    name: "jupyter",
    label: "Jupyter",
    shortDescription:
      "Interactive notebooks for YOLO11 training, ablation experiments, and numerical exploration.",
    color: "#f37626",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg",
    keyboardIcon: "/assets/keyboard/logos/jupyter.svg",
    keyboardColor: "#e66718",
  },
  [SkillNames.FASTAPI]: {
    id: 9,
    name: "fastapi",
    label: "FastAPI",
    shortDescription:
      "High-throughput Python inference APIs serving computer vision and simulation endpoints.",
    color: "#009688",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
    keyboardIcon: "/assets/keyboard/logos/fastapi.svg",
    keyboardColor: "#008275",
  },
  [SkillNames.CPP]: {
    id: 10,
    name: "cpp",
    label: "C++",
    shortDescription:
      "High-performance numerical kernels and systems foundations.",
    color: "#00599c",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
    keyboardIcon: "/assets/keyboard/logos/cpp.svg",
    keyboardColor: "#004e8c",
  },
  [SkillNames.LATEX]: {
    id: 11,
    name: "latex",
    label: "LaTeX",
    shortDescription:
      "Typesetting reactor kinetics derivations, boundary-value proofs, and technical reports.",
    color: "#008080",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/latex/latex-original.svg",
    keyboardIcon: "/assets/keyboard/logos/latex.svg",
    keyboardColor: "#006b6b",
  },
  [SkillNames.CLAUDE]: {
    id: 12,
    name: "claude",
    label: "AI Research",
    shortDescription:
      "Scientific machine learning, Neural ODEs, and AI-assisted numerical verification.",
    color: "#d97757",
    icon: "https://cdn.simpleicons.org/claude/D97757",
    keyboardIcon: "/assets/keyboard/logos/claude.svg",
    keyboardColor: "#d97757",
  },
  [SkillNames.TS]: {
    id: 13,
    name: "ts",
    label: "TypeScript",
    shortDescription:
      "Type-safe web interfaces for interactive scientific visualizations and developer tools.",
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    keyboardIcon: "/assets/keyboard/logos/ts.svg",
    keyboardColor: "#008fd5",
  },
  [SkillNames.JS]: {
    id: 14,
    name: "js",
    label: "JavaScript",
    shortDescription:
      "WebGL shaders, DOM animations, and browser-native interactive tools.",
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    keyboardIcon: "/assets/keyboard/logos/js.svg",
    keyboardColor: "#ff9408",
  },
  [SkillNames.REACT]: {
    id: 15,
    name: "react",
    label: "React",
    shortDescription:
      "Component-driven scientific dashboards and React Three Fiber 3D scenes.",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    keyboardIcon: "/assets/keyboard/logos/react.svg",
    keyboardColor: "#00cce8",
  },
  [SkillNames.NEXTJS]: {
    id: 16,
    name: "nextjs",
    label: "Next.js",
    shortDescription:
      "Full-stack App Router architecture with server-cached GitHub API integrations.",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    keyboardIcon: "/assets/keyboard/logos/nextjs.svg",
    keyboardColor: "#333537",
  },
  [SkillNames.TAILWIND]: {
    id: 17,
    name: "tailwind",
    label: "Tailwind CSS",
    shortDescription:
      "Precision dark-mode design systems and responsive scientific UI layouts.",
    color: "#38bdf8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    keyboardIcon: "/assets/keyboard/logos/tailwind.svg",
    keyboardColor: "#00bfd8",
  },
  [SkillNames.NODEJS]: {
    id: 18,
    name: "nodejs",
    label: "Node.js",
    shortDescription:
      "Tooling, build pipelines, and full-stack TypeScript runtimes.",
    color: "#6cc24a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    keyboardIcon: "/assets/keyboard/logos/nodejs.svg",
    keyboardColor: "#00952c",
  },
  [SkillNames.LINUX]: {
    id: 19,
    name: "linux",
    label: "Linux",
    shortDescription:
      "CLI workflows, compute environments, and reproducible shell automation.",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
    keyboardIcon: "/assets/keyboard/logos/linux.svg",
    keyboardColor: "#333537",
  },
  [SkillNames.GIT]: {
    id: 20,
    name: "git",
    label: "Git & GitHub",
    shortDescription:
      "Structured research repositories, CI verification workflows, and clean commit history.",
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    keyboardIcon: "/assets/keyboard/logos/git.svg",
    keyboardColor: "#ff4622",
  },
  [SkillNames.DOCKER]: {
    id: 21,
    name: "docker",
    label: "Docker",
    shortDescription:
      "Containerized simulation environments and reproducible deployment targets.",
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    keyboardIcon: "/assets/keyboard/logos/docker.svg",
    keyboardColor: "#009fe8",
  },
  [SkillNames.POSTGRES]: {
    id: 22,
    name: "postgres",
    label: "PostgreSQL",
    shortDescription:
      "Structured telemetry, experiment logging, and application persistence.",
    color: "#336791",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    keyboardIcon: "/assets/keyboard/logos/postgres.svg",
    keyboardColor: "#146888",
  },
  [SkillNames.VIM]: {
    id: 23,
    name: "vim",
    label: "Neovim / Vim",
    shortDescription:
      "Fast keyboard-driven editing across remote compute servers and local repos.",
    color: "#019733",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vim/vim-original.svg",
    keyboardIcon: "/assets/keyboard/logos/vim.svg",
    keyboardColor: "#009f18",
  },
  [SkillNames.VSCODE]: {
    id: 24,
    name: "vscode",
    label: "VS Code",
    shortDescription:
      "Primary IDE for Python debugging, Jupyter notebooks, and Next.js engineering.",
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
    keyboardIcon: "/assets/keyboard/logos/vscode.svg",
    keyboardColor: "#0066b8",
  },
};

export type Experience = {
  id: number;
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "2025", end: "Present" }],
    title: "Undergraduate Researcher — Computational Nuclear Engineering",
    company: "Arashsyberbrother Open Research Portfolio",
    description: [
      "Engineered a 7-ODE Point Reactor Kinetics simulator with 6 delayed-neutron precursor groups (Keepin U-235) and stiff implicit integrators (BDF2, Crank–Nicolson, Backward Euler), verified with 55 automated tests against the exact analytical Inhour benchmark.",
      "Built a modular 1D Neutron Diffusion eigenvalue solver for homogeneous and heterogeneous reflected cores, achieving +4641.1 pcm reflector savings, 22.0% core power flattening, and second-order convergence (p = 2.000) across 45 pytest modules.",
      "Benchmarked Physics-Informed Neural Networks (PINNs) in PyTorch against closed-form analytical solutions and Crank–Nicolson FDM for the 1D transient heat equation (<0.91% relative L2 error across 10,201 grid points).",
    ],
    skills: [
      SkillNames.PYTHON,
      SkillNames.NUMPY,
      SkillNames.SCIPY,
      SkillNames.PYTORCH,
      SkillNames.MATPLOTLIB,
      SkillNames.PYTEST,
      SkillNames.LATEX,
    ],
  },
  {
    id: 2,
    periods: [{ start: "2024", end: "Present" }],
    title: "Computer Vision & AI Systems Developer",
    company: "Open-Source Engineering · GitHub",
    description: [
      "Architected an end-to-end Smart License Plate Recognition system tailored for Iranian plates using YOLO11 object detection, OpenCV perspective normalization, and a modular Python backend.",
      "Developed reproducible Jupyter training & evaluation pipelines alongside full-stack TypeScript / Next.js interfaces and interactive 3D visualizations.",
    ],
    skills: [
      SkillNames.PYTHON,
      SkillNames.PYTORCH,
      SkillNames.OPENCV,
      SkillNames.JUPYTER,
      SkillNames.FASTAPI,
      SkillNames.NEXTJS,
      SkillNames.TS,
      SkillNames.GIT,
    ],
  },
];

export const themeDisclaimers = {
  light: [
    "Cherenkov flash warning: switching to light mode!",
    "Caution: photon flux exceeding comfortable monitor luminance!",
    "Light mode enabled — sunglasses recommended for reactor operators.",
  ],
  dark: [
    "Dark mode restored — optimal contrast for late-night solver debugging.",
    "Back to deep-space dark mode.",
    "Reactor control room dark theme active.",
  ],
};
