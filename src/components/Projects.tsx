import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Eye, Brain, Briefcase, FileCode, Check, ShieldCheck, Mic, Dumbbell } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  tech: string[];
  icon: any;
  githubUrl: string;
  liveUrl?: string;
  features: string[];
  fileName: string;
  codeSnippet: string;
}

const Projects = () => {
  const projects: Project[] = [
    {
      title: 'webscan',
      description: 'A single-file web-app security scanner I built to learn how baseline scanners work. Point it at one site you are authorized to test; it runs safe, read-only, WSTG-aligned checks and writes a Markdown + JSON report. Scope-locked and non-destructive (GET/HEAD/OPTIONS only).',
      tech: ['Python', 'requests', 'WSTG / OWASP'],
      icon: ShieldCheck,
      githubUrl: 'https://github.com/Anand-8876/webscan',
      features: ['Security headers, cookies, CORS, TLS', 'Exposed-file & endpoint discovery', 'Unauth-access & injection signals', 'Scope-locked, rate-limited, read-only'],
      fileName: 'scan.py',
      codeSnippet: `def in_scope(self, u):
    return urlparse(u).netloc == self.host

def get(self, path, auth=False, **kw):
    url = urljoin(self.base + "/", path.lstrip("/"))
    if not self.in_scope(url):   # never wander off the target host
        return None
    # rate-limit, then read-only request (no redirects followed)
    return self.s.get(url, headers=h, timeout=self.timeout,
                      allow_redirects=False, **kw)`
    },
    {
      title: 'CodeArena',
      description: 'A DSA practice platform and online judge: 100 problems, a Monaco editor, progressive unlocks and a leaderboard. A Python/JS judge runs submissions in a concurrency-limited subprocess pool with time/output/heap limits, cross-checked against reference solutions.',
      tech: ['Node.js', 'Express', 'SQLite', 'JWT', 'Python', 'Monaco'],
      icon: FileCode,
      githubUrl: 'https://github.com/Anand-8876/codearena',
      liveUrl: 'https://coding-round.vercel.app',
      features: ['Sandboxed code execution', 'Time / output / heap limits', 'Monaco editor', 'Leaderboard & unlocks'],
      fileName: 'judge-overview.txt',
      codeSnippet: `# How the judge runs code (summary, not source)
pool:    concurrency-limited subprocess pool
limits:  wall-time · output size · heap/memory
langs:   Python + JavaScript
verify:  run against reference solutions in both
         languages, diff stdout per test case
verdict: AC / WA / TLE / MLE / RE`
    },
    {
      title: 'Nova',
      description: 'A Jarvis-style voice and chat assistant that runs fully offline on my own machine: a LoRA fine-tuned Qwen3-1.7B (GGUF) on CPU via llama.cpp with streamed replies, Whisper speech-to-text and Piper text-to-speech for hands-free use, and a React console with an audio-reactive Three.js core. No cloud LLM APIs.',
      tech: ['Python', 'FastAPI', 'llama.cpp', 'Whisper', 'Piper', 'React', 'Three.js'],
      icon: Mic,
      githubUrl: 'https://github.com/Anand-8876/nova-app',
      features: ['Fine-tuned Qwen3-1.7B (LoRA)', 'Streamed replies on CPU', 'Whisper STT + Piper TTS', 'Audio-reactive 3D core'],
      fileName: 'main.py',
      codeSnippet: `def generate(req: ChatRequest):
    prompt = build_prompt(SYSTEM[req.mode], req.messages[-MAX_HISTORY:])
    with lock:
        raw, sent = "", 0
        for chunk in llm(prompt, max_tokens=MAX_TOKENS[req.mode],
                         stop=["<|im_end|>", "<|im_start|>"], stream=True):
            raw += chunk["choices"][0]["text"]
            visible = clean(raw).lstrip()   # hide <think> blocks
            if len(visible) > sent:
                yield visible[sent:]        # stream new text only
                sent = len(visible)`
    },
    {
      title: 'FitTrack',
      description: 'An AI nutrition and fitness tracker. Log meals by photo, text or entry; the Claude API returns structured outputs that itemise calories and macros (including Indian meals). A photo body-fat estimate drives Katch-McArdle targets. DB-backed sessions with hashed tokens and device revocation.',
      tech: ['Next.js', 'TypeScript', 'Prisma', 'Tailwind', 'Claude API'],
      icon: Brain,
      githubUrl: 'https://github.com/Anand-8876/fitness-track',
      features: ['Photo → macros (Claude API)', 'Structured-output parsing', 'Katch-McArdle targets', 'Hashed-token sessions'],
      fileName: 'macros.ts',
      codeSnippet: `// Claude returns a typed JSON schema, not prose,
// so the macros parse straight into the DB.
const { items } = await claude.structured({
  schema: MealSchema,          // zod/JSON schema
  input: photoOrText,
});
// -> [{ name, grams, kcal, protein, carbs, fat }]
await db.meal.create({ data: { userId, items } });`
    },
    {
      title: 'Anand-OS',
      description: 'A desktop operating system in the browser: a window manager, a Unix-style shell, an IndexedDB-backed file system, permission-sandboxed apps, and a Claude-powered assistant that drives the OS through tool calls.',
      tech: ['React', 'TypeScript', 'Zustand', 'Vite', 'Claude API'],
      icon: Briefcase,
      githubUrl: 'https://github.com/Anand-8876/Anand-OS',
      liveUrl: 'https://anand-os.vercel.app',
      features: ['Window manager + shell', 'IndexedDB file system', 'Permission-sandboxed apps', 'AI assistant via tool calls'],
      fileName: 'sandbox.ts',
      codeSnippet: `// Every app runs in a sandboxed iframe and must
// hold the permission for each syscall it makes.
function syscall(manifest, name, args) {
  const needed = REQUIRED[name];        // e.g. 'fs:write'
  if (needed && !manifest.permissions.includes(needed))
    throw new SyscallError(\`EPERM: \${name} needs \${needed}\`);
  return run(name, args);               // logged in Task Manager
}`
    },
    {
      title: 'Fitness Plan Tracker',
      description: 'An installable PWA for phone and desktop that tracks my daily routine, diet and gym split from a chosen start date: meals and protein, water, sets with last-time hints, weekly weigh-ins and progress charts. Works offline and keeps all data on the device.',
      tech: ['JavaScript', 'PWA', 'Service Worker', 'localStorage', 'CSS'],
      icon: Dumbbell,
      githubUrl: 'https://github.com/Anand-8876/fitness-tracker',
      liveUrl: 'https://fitness-tracker-opal-two.vercel.app',
      features: ['Installable, works offline', 'Date-wise daily logging', 'Weekly weigh-ins + charts', 'Data stays on device'],
      fileName: 'app.js',
      codeSnippet: `// Heaviest weight ever lifted for an exercise,
// counting only days before the one being viewed.
function bestKg(id, before) {
  let b = 0;
  for (const [d, r] of Object.entries(S().days))
    if (d < before)
      for (const s of validSets(r.sets?.[id]))
        b = Math.max(b, num(s.kg));
  return b;
}`
    },
    {
      title: 'SSI Sutra v3',
      description: 'HIPAA-oriented field-service and clinical operations platform (17+ modules) for surgical robots. Core engineer; sole owner of AWS/DevOps and security. Company code, so it is not public.',
      tech: ['React', 'Redux Toolkit', 'MUI', 'Node.js', 'Express', 'MongoDB', 'Redis', 'AWS', 'Docker', 'Nginx', 'GitLab CI/CD'],
      icon: Briefcase,
      githubUrl: 'https://github.com/Anand-8876',
      features: ['Blue/green EC2 deploys, no SSH', 'Trivy / Gitleaks / npm-audit gates', 'Least-privilege IAM + KMS secrets', 'Redis session revocation & CSRF'],
      fileName: 'pipeline-overview.yml',
      codeSnippet: `# Overview of the delivery pipeline (summary, not source code)
stages: [validate, security, package, build, image-scan, approve, deploy, observe]

security:  gitleaks, npm audit, trivy (fail on HIGH/CRITICAL), CycloneDX SBOM
images:    ECR, immutable tags, scan-on-push
staging:   from the staging branch, ~20 min deploys
prod:      only from v<x.y.z> tags, manual approval
deploy:    blue/green on EC2, health checks, gated rollback, no SSH
secrets:   SSM Parameter Store + Secrets Manager, KMS-encrypted`
    },
    {
      title: 'Mantra Nucleus',
      description: 'Hospital-management features built during my internship, including real-time video between users over WebRTC with Socket.io signalling. Company code, so it is not public.',
      tech: ['React', 'Vite', 'Node.js', 'Express', 'WebRTC', 'Socket.io', 'MongoDB'],
      icon: FileCode,
      githubUrl: 'https://github.com/Anand-8876',
      features: ['WebRTC real-time video', 'Socket.io signalling', 'React + Vite frontend', 'Node.js backend'],
      fileName: 'overview.md',
      codeSnippet: `# Overview (summary, not source code)
frontend:  React + Vite
backend:   Node.js / Express, MongoDB
realtime:  WebRTC peer connections for video,
           Socket.io for offer/answer/ICE signalling`
    },
    {
      title: 'Drowsiness Detection System',
      description: 'Webcam drowsiness detector: finds the eyes with dlib\'s 68 facial landmarks, computes the eye aspect ratio each frame, and sounds an alarm when the eyes stay closed too long. Adapted from an open-source project (mohitwildbeast/Driver-Drowsiness-Detector).',
      tech: ['Python', 'OpenCV', 'dlib', 'SciPy', 'imutils', 'pygame'],
      icon: Eye,
      githubUrl: 'https://github.com/Anand-8876/Drowsiness-detection-system',
      features: ['68-point facial landmarks', 'Eye aspect ratio (EAR)', 'Consecutive-frame threshold', 'Audio alarm'],
      fileName: 'drowsiness_detect.py',
      codeSnippet: `def eye_aspect_ratio(eye):
    A = distance.euclidean(eye[1], eye[5])
    B = distance.euclidean(eye[2], eye[4])
    C = distance.euclidean(eye[0], eye[3])
    return (A + B) / (2 * C)

if eyeAspectRatio < EYE_ASPECT_RATIO_THRESHOLD:
    COUNTER += 1
    if COUNTER >= EYE_ASPECT_RATIO_CONSEC_FRAMES:
        pygame.mixer.music.play(-1)   # wake the driver
else:
    pygame.mixer.music.stop()
    COUNTER = 0`
    },
    {
      title: 'Image Classification with CNN',
      description: 'A convolutional neural network trained from scratch on CIFAR-10 (10 classes) with TensorFlow/Keras. Three conv layers, two max-pooling layers and a dense head; about 70% test accuracy after 10 epochs.',
      tech: ['Python', 'TensorFlow', 'Keras', 'NumPy', 'Matplotlib'],
      icon: Brain,
      githubUrl: 'https://github.com/Anand-8876/image-classification-CNN',
      features: ['CIFAR-10, 10 classes', 'CNN built from scratch', '~70% test accuracy', 'Jupyter notebook'],
      fileName: 'cnn_cifar10.py',
      codeSnippet: `model = models.Sequential()
model.add(layers.Conv2D(32, (3,3), activation='relu', input_shape=(32,32,3)))
model.add(MaxPooling2D(2,2))
model.add(Conv2D(64, (3,3), activation='relu'))
model.add(MaxPooling2D(pool_size=(2,2)))
model.add(Conv2D(64, (3,3), activation='relu'))
model.add(layers.Flatten())
model.add(Dense(64, activation='relu'))
model.add(Dense(10, activation='softmax'))

model.compile(optimizer='adam',
              loss='sparse_categorical_crossentropy',
              metrics=['accuracy'])`
    },
    {
      title: 'Niyukti Job Portal',
      description: 'Frontend for a job portal (landing page with job categories, featured jobs and company spotlight), plus a prototype mock-interview app that uses the browser Web Speech API for voice answers.',
      tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'Framer Motion', 'Web Speech API'],
      icon: Briefcase,
      githubUrl: 'https://github.com/Anand-8876/Niyukti-JOB-Portal',
      features: ['Job categories & featured jobs', 'Company spotlight', 'Voice mock-interview prototype', 'Role-based routes (prototype)'],
      fileName: 'SpeechControls.tsx',
      codeSnippet: `const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognitionInstance = new SpeechRecognition();

recognitionInstance.continuous = true;
recognitionInstance.interimResults = true;
recognitionInstance.lang = 'en-US';

recognitionInstance.onresult = (event) => {
  let finalTranscript = '';
  for (let i = event.resultIndex; i < event.results.length; i++) {
    if (event.results[i].isFinal) {
      finalTranscript += event.results[i][0].transcript;
    }
  }
};`
    },
    {
      title: 'Nexus AI',
      description: 'Chat-assistant UI prototype in Next.js: login screen, collapsible sidebar, message history and typing indicator. Replies are simulated in the browser; no model backend is connected yet.',
      tech: ['Next.js', 'React', 'JavaScript', 'Tailwind CSS'],
      icon: Brain,
      githubUrl: 'https://github.com/Anand-8876/Nexus-Ai',
      features: ['Chat interface', 'Message history', 'Collapsible sidebar', 'Responsive layout'],
      fileName: 'chat.js',
      codeSnippet: `// Prototype: the reply is simulated locally for now
setIsLoading(true);
setTimeout(() => {
  const aiResponse = simulateAIResponse(currentInput);
  setMessages(prev => [...prev, { text: aiResponse, isUser: false }]);
  setIsLoading(false);
}, 1000 + Math.random() * 2000);`
    },
    {
      title: 'Cam Brain',
      description: 'In-browser computer vision with TensorFlow.js: classify uploaded or webcam images with MobileNet, detect objects with COCO-SSD, and teach new classes from the webcam with a KNN classifier on MobileNet features. Includes a FastAPI backend (work in progress) for MobileNetV2 transfer learning.',
      tech: ['React', 'Vite', 'TensorFlow.js', 'MobileNet', 'COCO-SSD', 'FastAPI', 'Keras'],
      icon: Brain,
      githubUrl: 'https://github.com/Anand-8876/cambrain',
      features: ['MobileNet image classification', 'COCO-SSD object detection', 'Webcam KNN trainer', 'FastAPI training backend (WIP)'],
      fileName: 'trainer.jsx',
      codeSnippet: `const classifier = knnClassifier.create();

const addExample = async (label) => {
  const img = webcamRef.current.getScreenshot();
  const imageElement = new Image();
  imageElement.src = img;
  imageElement.onload = () => {
    const activation = net.infer(imageElement, "conv_preds");
    classifier.addExample(activation, label);
  };
};

// later: const result = await classifier.predictClass(activation);`
    }
  ];

  // Keep track of active tab per project: 'readme' or 'code'
  const [activeTabs, setActiveTabs] = useState<Record<number, 'readme' | 'code'>>({});

  const toggleTab = (idx: number, tab: 'readme' | 'code') => {
    setActiveTabs(prev => ({
      ...prev,
      [idx]: tab
    }));
  };

  return (
    <section 
      id="projects" 
      className="py-24 px-4 sm:px-6 lg:px-8 bg-black border-t border-neutral-900 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-left mb-16 space-y-4">
          <p className="text-xs font-mono text-neutral-500 uppercase tracking-widest">&gt; // 03. CODE_REPOSITORY</p>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight uppercase">
            Featured Projects
          </h2>
          <div className="w-16 h-1 bg-neutral-800 rounded-full"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const ProjectIcon = project.icon;
            const currentTab = activeTabs[index] || 'readme';

            return (
              <div
                key={index}
                className="editor-window flex flex-col hover:border-neutral-700 transition-colors duration-300 min-h-[440px]"
              >
                
                {/* Editor Header Bar */}
                <div className="editor-header flex justify-between items-center select-none">
                  {/* Left Mock Window Dots */}
                  <div className="flex items-center">
                    <div className="editor-dot bg-neutral-800"></div>
                    <div className="editor-dot bg-neutral-800"></div>
                    <div className="editor-dot bg-neutral-800"></div>
                    
                    {/* Tabs */}
                    <div className="flex ml-4 h-9">
                      <button
                        onClick={() => toggleTab(index, 'readme')}
                        className={`editor-tab text-[10px] ${currentTab === 'readme' ? 'active font-bold border-b border-white text-white' : 'text-neutral-500'}`}
                      >
                        readme.md
                      </button>
                      <button
                        onClick={() => toggleTab(index, 'code')}
                        className={`editor-tab text-[10px] ${currentTab === 'code' ? 'active font-bold border-b border-white text-white' : 'text-neutral-500'}`}
                      >
                        {project.fileName}
                      </button>
                    </div>
                  </div>

                  {/* Right Action Links */}
                  <div className="flex items-center gap-1.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="flex items-center gap-1 px-1.5 py-1 rounded bg-neutral-900 border border-neutral-850 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors font-mono text-[9px] uppercase tracking-wider"
                    >
                      <ExternalLink className="w-3 h-3" /> Live
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} on GitHub`}
                    className="p-1 rounded bg-neutral-900 border border-neutral-850 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                  </a>
                  </div>
                </div>

                {/* Editor Body */}
                <div className="p-6 flex-1 flex flex-col justify-between bg-neutral-950 font-mono text-xs text-neutral-400">
                  <AnimatePresence mode="wait">
                    {currentTab === 'readme' ? (
                      <motion.div
                        key="readme"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.15 }}
                        className="space-y-4 flex-1 flex flex-col justify-between"
                      >
                        <div>
                          {/* Heading */}
                          <div className="flex items-center space-x-2.5 mb-2.5">
                            <div className="w-7 h-7 rounded bg-neutral-900 border border-neutral-850 flex items-center justify-center">
                              <ProjectIcon className="w-4 h-4 text-white" />
                            </div>
                            <h3 className="text-base font-bold text-white tracking-wide">
                              {project.title}
                            </h3>
                          </div>

                          {/* Description */}
                          <p className="text-neutral-400 leading-relaxed text-[11px] mb-4">
                            {project.description}
                          </p>

                          {/* Key Features */}
                          <div className="space-y-1.5 mb-4">
                            <span className="text-neutral-600 block text-[9px] uppercase tracking-widest">// key_features:</span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-[11px]">
                              {project.features.map((feat, fIdx) => (
                                <div key={fIdx} className="flex items-center space-x-1.5 text-neutral-300">
                                  <Check className="w-3 h-3 text-neutral-600 flex-shrink-0" />
                                  <span className="truncate">{feat}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Tech pills */}
                        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-neutral-900/60">
                          {project.tech.map((t, tIdx) => (
                            <span
                              key={tIdx}
                              className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-850 text-neutral-400 text-[10px]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="code"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.15 }}
                        className="flex-1 flex flex-col"
                      >
                        <span className="text-neutral-700 block mb-2 select-none">// {project.fileName} - Core Implementation snippet</span>
                        <div className="bg-neutral-900/60 p-4 rounded border border-neutral-900 overflow-x-auto font-mono text-[10px] text-neutral-300 leading-normal flex-1">
                          <pre className="whitespace-pre">
                            <code>{project.codeSnippet}</code>
                          </pre>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </div>
            );
          })}
        </div>

        {/* View All Projects Action */}
        <div className="text-center mt-16">
          <p className="font-mono text-xs text-neutral-500 mb-4">// Browse all public repositories and commits</p>
          <a
            href="https://github.com/Anand-8876"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-6 py-3.5 bg-white text-black font-semibold rounded hover:bg-neutral-200 transition-colors"
          >
            <Github className="w-4 h-4" />
            <span className="font-mono text-xs uppercase tracking-wider">github.com/Anand-8876</span>
          </a>
        </div>

      </div>
    </section>
  );
};

export default Projects;