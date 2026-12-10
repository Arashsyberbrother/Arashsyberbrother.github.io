import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

const BASE_PATH = "/assets/projects-screenshots";

const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener noreferrer"
          target="_blank"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Explore Repository
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && repo !== live && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener noreferrer"
          target="_blank"
          href={repo}
        >
          <Button variant={"outline"} size={"sm"}>
            GitHub Source
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});

const PROJECT_SKILLS = {
  python: brand("Python", "python-mono.svg"),
  numpy: brand("NumPy", "numpy-mono.svg"),
  scipy: brand("SciPy", "scipy-mono.svg"),
  pytorch: brand("PyTorch", "pytorch-mono.svg"),
  matplotlib: brand("Matplotlib", "matplotlib-mono.svg"),
  pytest: brand("pytest", "pytest-mono.svg"),
  opencv: brand("OpenCV", "opencv-mono.svg"),
  jupyter: brand("Jupyter", "jupyter-mono.svg"),
  fastapi: brand("FastAPI", "fastapi-mono.svg"),
  git: brand("Git", "git-mono.svg"),
  linux: brand("Linux", "linux-mono.svg"),
  next: brand("Next.js", "nextdotjs-mono.svg"),
  ts: brand("TypeScript", "typescript-mono.svg"),
  react: brand("React", "react-mono.svg"),
  tailwind: brand("Tailwind CSS", "tailwind-css-mono.svg"),
  motion: brand("Motion", "motion.svg"),
  gsap: brand("GSAP", "gsap-mono.svg"),
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "prke",
    category: "Reactor Kinetics",
    title: "Reactor Point Kinetics & Transient Analysis",
    src: `${BASE_PATH}/prke/landing.png`,
    screenshots: [
      "landing.png",
      "positive-step.png",
      "convergence.png",
      "sensitivity.png",
    ],
    skills: {
      frontend: [PROJECT_SKILLS.matplotlib, PROJECT_SKILLS.pytest],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.numpy,
        PROJECT_SKILLS.scipy,
        PROJECT_SKILLS.git,
      ],
    },
    live: "https://github.com/Arashsyberbrother/reactor-point-kinetics-transient-analysis",
    github:
      "https://github.com/Arashsyberbrother/reactor-point-kinetics-transient-analysis",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            7-ODE Point Reactor Kinetics simulator with 6 delayed-neutron
            precursor groups &amp; stiff implicit solvers.
          </TypographyP>
          <TypographyP className="font-mono">
            Models time-dependent neutron population and thermal power evolution
            under control rod insertions, scram shutdowns, reactivity ramps,
            and prompt-critical transients using Keepin U-235 delayed precursor
            data.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Implicit Solvers &amp; Analytical Verification
          </TypographyH3>
          <ul className="list-disc ml-6 font-mono space-y-2 mb-6">
            <li>
              Implements BDF2, Crank–Nicolson, and Backward Euler stiff implicit
              time integrators alongside the Prompt Jump Approximation.
            </li>
            <li>
              Verified against the exact analytical Inhour equation across{" "}
              <strong>55 automated pytest checks (55/55 passing)</strong>.
            </li>
          </ul>
          <SlideShow
            images={[
              `${BASE_PATH}/prke/landing.png`,
              `${BASE_PATH}/prke/positive-step.png`,
              `${BASE_PATH}/prke/convergence.png`,
              `${BASE_PATH}/prke/sensitivity.png`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "diffusion",
    category: "Neutronics",
    title: "1D Neutron Diffusion Reactor Simulator",
    src: `${BASE_PATH}/diffusion/landing.png`,
    screenshots: [
      "landing.png",
      "bare-vs-reflector.png",
      "mesh-convergence.png",
      "critical-thickness.png",
    ],
    skills: {
      frontend: [PROJECT_SKILLS.matplotlib, PROJECT_SKILLS.pytest],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.numpy,
        PROJECT_SKILLS.scipy,
        PROJECT_SKILLS.git,
      ],
    },
    live: "https://github.com/Arashsyberbrother/neutron-diffusion-reactor-simulator",
    github:
      "https://github.com/Arashsyberbrother/neutron-diffusion-reactor-simulator",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Finite-difference criticality eigenvalue solver for bare and
            reflected nuclear reactor cores.
          </TypographyP>
          <TypographyP className="font-mono">
            Solves the 1D 1-group steady-state neutron diffusion eigenvalue
            problem using power iteration, computing scalar neutron flux,
            normalized power density, reflector savings, and critical fuel
            thickness.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Benchmark Highlights
          </TypographyH3>
          <ul className="list-disc ml-6 font-mono space-y-2 mb-6">
            <li>
              Reflector savings of <strong>+4641.1 pcm</strong> (bare keff
              1.0901 vs. reflected keff 1.1365) with <strong>22.0%</strong>{" "}
              peak-to-average core power flattening.
            </li>
            <li>
              Spatial convergence order verified at <strong>p = 2.000</strong>{" "}
              (R² = 1.0000) and <strong>0.44 pcm</strong> error vs. closed-form
              slab benchmark across <strong>45/45 passing tests</strong>.
            </li>
          </ul>
          <SlideShow
            images={[
              `${BASE_PATH}/diffusion/landing.png`,
              `${BASE_PATH}/diffusion/bare-vs-reflector.png`,
              `${BASE_PATH}/diffusion/mesh-convergence.png`,
              `${BASE_PATH}/diffusion/critical-thickness.png`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "pinn",
    category: "Scientific ML",
    title: "Physics-Informed Neural Network Lab",
    src: `${BASE_PATH}/pinn/landing.png`,
    screenshots: ["landing.png", "pinn-solution.png", "abs-error.png"],
    skills: {
      frontend: [PROJECT_SKILLS.matplotlib, PROJECT_SKILLS.pytest],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.pytorch,
        PROJECT_SKILLS.numpy,
        PROJECT_SKILLS.scipy,
      ],
    },
    live: "https://github.com/Arashsyberbrother/physics-informed-neural-network-lab",
    github:
      "https://github.com/Arashsyberbrother/physics-informed-neural-network-lab",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Benchmarking PyTorch PINNs against analytical Fourier solutions &amp;
            Crank–Nicolson FDM.
          </TypographyP>
          <TypographyP className="font-mono">
            A reproducible scientific machine learning laboratory solving the 1D
            transient heat equation via automatic differentiation of PDE
            residuals, boundary losses, and initial-condition constraints.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Quantitative Validation
          </TypographyH3>
          <ul className="list-disc ml-6 font-mono space-y-2 mb-6">
            <li>
              Evaluated across a <strong>101 × 101</strong> spatio-temporal grid
              (10,201 points) against the exact analytical solution and Crank–Nicolson
              finite-difference baseline.
            </li>
            <li>
              Achieves <strong>0.91% relative L2 error</strong> (9.06 × 10⁻³)
              backed by <strong>19/19 automated verification tests</strong>.
            </li>
          </ul>
          <SlideShow
            images={[
              `${BASE_PATH}/pinn/landing.png`,
              `${BASE_PATH}/pinn/pinn-solution.png`,
              `${BASE_PATH}/pinn/abs-error.png`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "lpr",
    category: "Computer Vision",
    title: "Smart Persian License Plate Recognition",
    src: `${BASE_PATH}/lpr/landing.svg`,
    screenshots: ["landing.svg"],
    skills: {
      frontend: [PROJECT_SKILLS.fastapi, PROJECT_SKILLS.jupyter],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.pytorch,
        PROJECT_SKILLS.opencv,
        PROJECT_SKILLS.git,
      ],
    },
    live: "https://github.com/Arashsyberbrother/smart-license-plate-recognition",
    github:
      "https://github.com/Arashsyberbrother/smart-license-plate-recognition",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Real-time Iranian license plate detection &amp; OCR system powered by
            YOLO11 and OpenCV.
          </TypographyP>
          <TypographyP className="font-mono">
            Combines deep object detection with geometric perspective correction,
            character segmentation, and a modular Python inference backend for
            multi-format Persian vehicle plates.
          </TypographyP>
          <ProjectsLinks
            live={this.live}
            repo="https://github.com/Arashsyberbrother/yolo11-persian-license-plate-recognition"
          />
          <SlideShow images={[`${BASE_PATH}/lpr/landing.svg`]} />
        </div>
      );
    },
  },
  {
    id: "khak",
    category: "Application",
    title: "Khak (اپ خاک شهدا)",
    src: `${BASE_PATH}/khak/landing.svg`,
    screenshots: ["landing.svg"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.git, PROJECT_SKILLS.linux],
    },
    live: "https://github.com/Arashsyberbrother/Khak",
    github: "https://github.com/Arashsyberbrother/Khak",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Khak — dedicated open-source cultural &amp; memorial application.
          </TypographyP>
          <TypographyP className="font-mono">
            Hosted on GitHub under Arashsyberbrother/Khak, focused on clean
            accessible presentation and Persian content support.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <SlideShow images={[`${BASE_PATH}/khak/landing.svg`]} />
        </div>
      );
    },
  },
  {
    id: "github-showcase",
    category: "3D Web Showcase",
    title: "Interactive 3D Portfolio & GitHub Hub",
    src: `${BASE_PATH}/github/banner.png`,
    screenshots: ["banner.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.motion,
        PROJECT_SKILLS.gsap,
      ],
      backend: [PROJECT_SKILLS.git],
    },
    live: "https://github.com/Arashsyberbrother",
    github: "https://github.com/Arashsyberbrother",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Interactive 3D mechanical keyboard, live GitHub telemetry &amp;
            scientific showcase.
          </TypographyP>
          <TypographyP className="font-mono">
            Built with Next.js App Router, Three.js / Chibi3D, GSAP scroll
            choreography, Motion animations, and live GitHub REST integration
            tailored for Arash Mohammadrezaei (@Arashsyberbrother).
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <SlideShow images={[`${BASE_PATH}/github/banner.png`]} />
        </div>
      );
    },
  },
];

export default projects;
