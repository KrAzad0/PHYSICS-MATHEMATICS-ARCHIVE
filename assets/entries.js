/* Add one object per entry. Use unique IDs and actual publication dates. */
window.ARCHIVE_ENTRIES = [
  {
    "id": "PHY-QM-0001",
    "title": "Infinite square well: quantization from boundary conditions",
    "subject": "Physics",
    "topic": "Quantum Mechanics",
    "kind": "Problem",
    "level": "Foundation",
    "status": "Starter",
    "date": "2026-11-29",
    "tags": [
      "Schrödinger equation",
      "eigenvalues",
      "boundary conditions"
    ],
    "sections": [
      [
        "Problem",
        "Find the normalized stationary states and energy levels of a particle of mass m in 0 < x < L, with infinite walls."
      ],
      [
        "Derivation",
        "Inside the well, \\(-\\hbar^2\\psi''/(2m)=E\\psi\\). For positive energy, let \\(k^2=2mE/\\hbar^2\\), so \\(\\psi=A\\sin kx+B\\cos kx\\). The conditions \\(\\psi(0)=\\psi(L)=0\\) imply \\(B=0\\), \\(kL=n\\pi\\), \\(n=1,2,\\ldots\\). Since \\(\\int_0^L\\sin^2(n\\pi x/L)dx=L/2\\), normalization fixes \\(A=\\sqrt{2/L}\\)."
      ],
      [
        "Result",
        "\\[\\boxed{E_n=\\frac{n^2\\pi^2\\hbar^2}{2mL^2},\\quad \\psi_n(x)=\\sqrt{\\frac2L}\\sin\\frac{n\\pi x}{L}}\\] The wavefunction vanishes outside the well."
      ],
      [
        "Check and extension",
        "The energy scales as inverse length squared; n=0 is excluded because it produces the zero function. Compare with periodic boundary conditions on a circle."
      ],
      [
        "Reference",
        "Standard textbook problem; see Griffiths and Schroeter, Introduction to Quantum Mechanics, chapter on the time-independent Schrödinger equation."
      ]
    ]
  },
  {
    "id": "PHY-CM-0001",
    "title": "Euler–Lagrange equation from stationary action",
    "subject": "Physics",
    "topic": "Classical Mechanics",
    "kind": "Derivation",
    "level": "Intermediate",
    "status": "Starter",
    "date": "2026-11-29",
    "tags": [
      "variational calculus",
      "action"
    ],
    "sections": [
      [
        "Assumptions",
        "Let \\(S[q]=\\int_{t_1}^{t_2} L(q,\\dot q,t)dt\\) with a smooth Lagrangian and fixed endpoints."
      ],
      [
        "Proof",
        "Vary \\(q\\mapsto q+\\epsilon\\eta\\), with \\(\\eta(t_1)=\\eta(t_2)=0\\). Then \\[\\left.\\frac{dS}{d\\epsilon}\\right|_0=\\int_{t_1}^{t_2}(L_q\\eta+L_{\\dot q}\\dot\\eta)dt.\\] Integration by parts eliminates the second derivative of the variation: \\[\\delta S=\\int_{t_1}^{t_2}(L_q-\\tfrac{d}{dt}L_{\\dot q})\\eta\\,dt.\\] Since \\(\\eta\\) is arbitrary, the fundamental lemma yields the result."
      ],
      [
        "Result",
        "\\[\\boxed{\\frac{d}{dt}\\frac{\\partial L}{\\partial\\dot q}-\\frac{\\partial L}{\\partial q}=0}\\] For \\(L=m\\dot q^2/2-V(q)\\), this gives \\(m\\ddot q=-V'(q)\\)."
      ],
      [
        "Reference",
        "Standard variational mechanics; Goldstein, Poole and Safko, Classical Mechanics."
      ]
    ]
  },
  {
    "id": "PHY-ED-0001",
    "title": "Gauss's law and spherical symmetry",
    "subject": "Physics",
    "topic": "Electrodynamics",
    "kind": "Concept",
    "level": "Foundation",
    "status": "Starter",
    "date": "2026-11-29",
    "tags": [
      "electrostatics",
      "flux"
    ],
    "sections": [
      [
        "Definition",
        "In SI units \\(\\oint_{\\partial V}\\mathbf E\\cdot d\\mathbf A=Q_{\\rm enc}/\\epsilon_0\\). The divergence theorem gives \\(\\nabla\\cdot\\mathbf E=\\rho/\\epsilon_0\\) for smooth fields and densities."
      ],
      [
        "Example",
        "For a point charge, spherical symmetry gives constant radial magnitude on a sphere, hence \\(4\\pi r^2E=Q/\\epsilon_0\\) and \\(\\mathbf E=Q\\hat{\\mathbf r}/(4\\pi\\epsilon_0r^2)\\) for \\(r>0\\)."
      ],
      [
        "Limitation",
        "Gauss's law always holds in classical electromagnetism; symmetry is needed to extract the field by this simple argument."
      ]
    ]
  },
  {
    "id": "MAT-LA-0001",
    "title": "Eigenvalues of a Hermitian matrix are real",
    "subject": "Mathematics",
    "topic": "Linear Algebra",
    "kind": "Problem",
    "level": "Foundation",
    "status": "Starter",
    "date": "2026-11-29",
    "tags": [
      "inner product",
      "spectral theory"
    ],
    "sections": [
      [
        "Problem",
        "Suppose \\(A=A^\\dagger\\) and \\(Av=\\lambda v\\), \\(v\\ne0\\). Prove that \\(\\lambda\\in\\mathbb R\\)."
      ],
      [
        "Proof",
        "Multiplication by \\(v^\\dagger\\) yields \\(v^\\dagger Av=\\lambda v^\\dagger v\\). Taking the conjugate gives \\(v^\\dagger A^\\dagger v=\\bar\\lambda v^\\dagger v\\). Hermiticity implies \\((\\lambda-\\bar\\lambda)\\|v\\|^2=0\\). Since the norm is positive, \\(\\lambda=\\bar\\lambda\\)."
      ],
      [
        "Connection",
        "Finite-dimensional quantum observables are represented by Hermitian matrices. The infinite-dimensional analogue requires careful self-adjointness and domain conditions."
      ]
    ]
  },
  {
    "id": "MAT-AN-0001",
    "title": "The Gaussian integral by polar coordinates",
    "subject": "Mathematics",
    "topic": "Real Analysis",
    "kind": "Derivation",
    "level": "Intermediate",
    "status": "Starter",
    "date": "2026-11-29",
    "tags": [
      "integration",
      "probability"
    ],
    "sections": [
      [
        "Derivation",
        "For \\(a>0\\), let \\(I=\\int_{\\mathbb R}e^{-ax^2}dx>0\\). Tonelli's theorem gives \\(I^2=\\int_{\\mathbb R^2}e^{-a(x^2+y^2)}dxdy\\). Using polar coordinates, \\[I^2=2\\pi\\int_0^\\infty re^{-ar^2}dr=\\frac{\\pi}{a}.\\]"
      ],
      [
        "Result",
        "\\[\\boxed{I=\\sqrt{\\frac{\\pi}{a}}}\\]"
      ],
      [
        "Application",
        "Gaussian wave packets, the harmonic oscillator and normal probability densities. The condition a>0 ensures convergence."
      ]
    ]
  },
  {
    "id": "MAT-TO-0001",
    "title": "The circle and periodic boundary conditions",
    "subject": "Mathematics",
    "topic": "Topology",
    "kind": "Concept",
    "level": "Intermediate",
    "status": "Starter",
    "date": "2026-11-29",
    "tags": [
      "circle",
      "Fourier modes",
      "quantum mechanics"
    ],
    "sections": [
      [
        "Definition",
        "The circle can be modeled as \\(S^1=\\mathbb R/(2\\pi\\mathbb Z)\\). Ordinary single-valued functions obey \\(f(\\theta+2\\pi)=f(\\theta)\\)."
      ],
      [
        "Spectral connection",
        "With periodic boundary conditions, the eigenfunctions of \\(-d^2/d\\theta^2\\) are \\(e^{im\\theta}/\\sqrt{2\\pi}\\) for \\(m\\in\\mathbb Z\\), with eigenvalues \\(m^2\\). A free particle on a ring of radius \\(R\\) therefore has \\(E_m=\\hbar^2m^2/(2MR^2)\\)."
      ],
      [
        "Extension",
        "Compare with twisted boundary conditions or a two-dimensional torus. A ring model alone does not describe a three-dimensional confined hydrogen atom."
      ]
    ]
  },
  {
    "id": "RES-0001",
    "title": "Hydrogen confinement on a toroidal domain",
    "subject": "Physics",
    "topic": "Quantum Mechanics",
    "kind": "Research",
    "level": "Advanced",
    "status": "Draft",
    "date": "2026-11-29",
    "tags": [
      "torus",
      "hydrogen",
      "attosecond pulse"
    ],
    "sections": [
      [
        "Research question",
        "How do confinement and a time-dependent external electric field modify hydrogenic dynamics relative to an appropriate field-free reference?"
      ],
      [
        "Model proposal",
        "Start from \\(\\hat H(t)=-\\hbar^2\\nabla^2/(2\\mu)-e^2/(4\\pi\\epsilon_0|\\mathbf r-\\mathbf r_p|)+V_{\\rm conf}(\\mathbf r)+V_{\\rm field}(\\mathbf r,t)\\). Specify the proton location, boundary conditions, field coupling and gauge before calculation."
      ],
      [
        "Verification plan",
        "Test field-free limits, grid convergence, norm conservation for unitary evolution, and comparison with the unconfined hydrogen spectrum as confinement is relaxed. This is a proposed investigation, not a verified research result."
      ]
    ]
  },
  {
    "id": "COMP-0001",
    "title": "Numerical differentiation: central difference",
    "subject": "Mathematics",
    "topic": "Numerical Methods",
    "kind": "Computation",
    "level": "Foundation",
    "status": "Starter",
    "date": "2026-11-29",
    "tags": [
      "finite difference",
      "Taylor expansion"
    ],
    "sections": [
      [
        "Method",
        "For sufficiently smooth \\(f\\), Taylor expansion at \\(x\\pm h\\) gives \\[f'(x)=\\frac{f(x+h)-f(x-h)}{2h}+O(h^2).\\]"
      ],
      [
        "Experiment",
        "Use f(x)=sin(x) at x=1. Evaluate the approximation for h=0.1, 0.05, 0.025, and compare with cos(1). Before roundoff dominates, halving h should reduce the leading error by approximately four."
      ],
      [
        "Status",
        "Suggested reproducibility exercise; numerical execution is not claimed."
      ]
    ]
  },
  {
    "id": "EXAM-0001",
    "title": "Scaling the period of a simple pendulum",
    "subject": "Physics",
    "topic": "Classical Mechanics",
    "kind": "Exam",
    "level": "Foundation",
    "status": "Starter",
    "date": "2026-11-29",
    "tags": [
      "entrance practice",
      "dimensional analysis"
    ],
    "sections": [
      [
        "Original practice problem",
        "A simple pendulum has length L and local gravitational acceleration g. For small oscillations, what happens to the period if L is quadrupled?"
      ],
      [
        "Solution",
        "The equation \\(\\ddot\\theta+(g/L)\\theta=0\\) follows from linearizing \\(\\sin\\theta\\approx\\theta\\). Therefore \\(T=2\\pi\\sqrt{L/g}\\). Replacing \\(L\\) by \\(4L\\) doubles \\(T\\)."
      ],
      [
        "Note",
        "Original illustrative practice question, not attributed to a specific examination."
      ]
    ]
  },
  {
    "id": "FORM-0001",
    "title": "Canonical quantum mechanics formulas",
    "subject": "Physics",
    "topic": "Quantum Mechanics",
    "kind": "Formula",
    "level": "Foundation",
    "status": "Starter",
    "date": "2026-11-29",
    "tags": [
      "revision",
      "operators"
    ],
    "sections": [
      [
        "Relations",
        "\\[\\langle A\\rangle=\\langle\\psi|\\hat A|\\psi\\rangle,\\quad \\Delta A^2=\\langle A^2\\rangle-\\langle A\\rangle^2\\] \\[\\Delta A\\,\\Delta B\\ge\\frac12|\\langle[\\hat A,\\hat B]\\rangle|,\\quad [\\hat x,\\hat p]=i\\hbar\\]"
      ],
      [
        "Conditions",
        "Use normalized states and appropriate self-adjoint operators with required domain and finite-moment conditions."
      ]
    ]
  }
];
window.STUDY_LOG = [];
