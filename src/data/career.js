// All career content for the site lives in this file.
// To update the portfolio after a career change, edit the data below;
// the components in src/components only handle layout and styling.

export const profile = {
  firstName: 'Cyrus',
  lastName: 'Yong',
  tagline: 'Aspiring Embedded Systems Engineer',
  // Used for the link preview (og:description) in index.html.
  shortDescription: 'Aspiring Embedded Systems Engineer — Computer Science student at Georgia Tech',
  heroIntro:
    "I'm a Computer Science student at Georgia Tech with a simple goal of building embedded systems from the ground up, for the rest of my life. I love the whole loop of firmware in C, designing the PCB in KiCad, wiring, testing, and 3D printing the enclosure that holds it all. Seeing what I built come to life in the physical world is everything.",
  photo: '/assets/IMG_1927.jpeg',
}

export const about = {
  paragraphs: [
    "I am a Computer Science major who spent my early years of college building full stack web applications from React front ends to serverless backends using AWS tools. Then I moved into embedded systems, and that's where I found my passion.",
    "I'm currently pursuing a B.S. in Computer Science at Georgia Tech, with a minor in Robotics, and I spend most of my free time discovering new ideas with hardware.",
    "What I love is the whole loop: put together a system on a breadboard, write the firmware, design the PCB, test the product, and 3D print an enclosure to finish it off. Taking a project from an idea in my head to a physical thing sitting on my desk is what I love about the world of embedded systems. I like to see the things I create come to life and interact with people in the real world.",
  ],
  glance: [
    { label: 'Name', value: 'Cyrus Yong' },
    { label: 'Role', value: 'CS Student' },
    { label: 'Location', value: 'Atlanta, GA' },
    { label: 'Focus', value: 'Embedded / Firmware' },
    { label: 'Stack', value: 'Bare-metal C' },
    { label: 'Status', value: 'Interning & Building', accent: true },
  ],
}

export const skills = {
  embedded: [
    'C (bare metal)', 'STM32 / ARM Cortex M', 'RP2040', 'Raspberry Pi',
    'VHDL / FPGA', 'SPI / I2C / UART', 'PWM / GPIO / Timers',
    'KiCad (PCB)', 'Fusion 360', '3D Printing', 'Scope / Logic Analyzer',
  ],
  languages: ['C', 'C++', 'Python', 'Java', 'JavaScript', 'TypeScript', 'VHDL', 'Assembly'],
  softwareTools: ['ROS 2', 'Docker', 'Kubernetes', 'NATS', 'Prometheus', 'Grafana', 'FastAPI', 'ReactJS', 'LiteLLM', 'OpenCV', 'Git', 'Linux / Bash', 'SSH', 'AWS', 'Firebase'],
}

export const interests = [
  'Building embedded devices', 'Writing Firmware', 'PCB design',
  '3D printing', 'Debugging Hardware', 'Robotics',
]

export const education = [
  {
    school: 'Georgia Institute of Technology',
    dates: 'Aug 2024 – Dec 2027',
    degree: 'B.S. Computer Science · Minor: Robotics · GPA 3.6',
    details: "Dean's List F24 / S25",
  },
  {
    school: 'Georgia State University',
    dates: 'Aug 2022 – May 2024',
    degree: 'B.S. Computer Science (transferred to GT) · GPA 3.7',
    details: "President's List S23 / S24 · Dean's List F23",
  },
]

export const experience = [
  {
    title: 'Software Engineering Intern — Georgia Tech Research Institute (GTRI)',
    dates: 'Aug 2026 – Present',
    org: 'Applied Systems Laboratory · Systems Integration Division',
    bullets: [
      'Containerized every component of an existing hypersonic test suite with Docker, using a shared base image for common packages and logic, layered with per-component images that add only the dependencies each service needs.',
      'Migrated the suite to Kubernetes using Services for inter-component networking and a StatefulSet for the NATS messaging layer; gathered metrics with Prometheus and displayed them in Grafana dashboards.',
      'Migrating legacy C++ code to FACE-compliant architecture, working in the transport services (TSS) layer that routes device-service data to the ports mission components subscribe to.',
      'Refactored message-handling code for a communication protocol, removing duplicated memcpy logic and passing messages directly to existing handlers to reduce redundancy.',
      'Mapped the data each FACE message requires and where it originates, tracking sources and dependencies to guide the migration.',
    ],
  },
  {
    title: 'Undergraduate Researcher — Georgia Tech',
    dates: 'Aug 2025 – May 2026',
    org: 'Intelligent Platform for Crowdsourcing (VIP)',
    bullets: [
      "Built a structured data-extraction pipeline with LiteLLM on GT's PACE GPU cluster.",
      'Developed a RAG chatbot backend with controlled retrieval to reduce hallucinations.',
    ],
  },
]

// PrimPad's full write-up. It was the featured project until Dec 2026 and now shows as a
// More Projects card. To feature it again, change "featuredProject = roboprimp" further down to "featuredProject = primpad".
export const primpad = {
  badge: 'DISCOVERY PROJECT',
  title: 'PrimPad',
  link: 'https://github.com/cyrusyong/macropad',
  sidePanel: 'keyMap',
  skillsTitle: 'ECE Skills Gained',
  // Milestones from the build log below.
  progress: [
    { done: true, text: 'Breadboard prototype on a Raspberry Pi Pico, autoclicker working' },
    { done: true, text: 'Firmware for all four macros, with switch debouncing' },
    { done: true, text: 'KiCad schematic and PCB layout, Gerber and drill files' },
    { done: true, text: 'PCBs fabricated by JLCPCB' },
    { done: true, text: 'SMD LED and resistor soldered, Cherry MX switches mounted' },
    { done: true, text: 'Enclosure designed in Fusion 360 and 3D printed' },
  ],
  subtitle: 'Custom 4 key USB HID macropad — firmware + PCB + enclosure',
  tags: ['Raspberry Pi Pico', 'RP2040', 'Bare-metal C', 'TinyUSB', 'USB HID', 'KiCad', '3D Printing'],
  heroImage: { src: '/assets/final_cropped.jpg', alt: 'PrimPad hero shot' },
  gallery: [
    { src: '/assets/kicad_layout.png', alt: 'KiCad PCB layout' },
    { src: '/assets/3d_design.png', alt: '3D printed enclosure' },
    { src: '/assets/wiring.png', alt: 'Internals / wiring' },
  ],
  video: '/assets/IMG_0218.mp4',
  paragraphs: [
    'PrimPad is a four key USB macropad I designed and built from the ground up. Firmware, PCB board, and enclosure all my own work. It runs on a Raspberry Pi Pico (RP2040) flashed with bare metal C firmware I wrote against the TinyUSB stack, so the board shows up on any computer as a standard USB HID composite device: part keyboard, part mouse.',
    "Each key is mapped to a macro I use. The first is an autoclicker: press it and the firmware fires a rapid, repeating stream of 'F' keypresses. I use this for games and anything that rewards mashing one key. The second is an app launcher: a single tap opens a pinned app from the Windows taskbar, then runs a timed series of presses to advance through its loading and start up screens so I skip straight to the part I care about. The third key is a macro that brings Discord to the foreground, opens a specific conversation, types a preset message, and sends it, all from one press. The fourth button is to shut down the PC in thirty seconds.",
    'I built PrimPad to practice building every layer of the stack. On the firmware side I handled USB descriptor setup and key event reporting through TinyUSB, debounced the switches, and built the timing logic for the multi step macros. The launcher and Discord keys in particular depend on carefully spaced delays so the app has time to respond between inputs. On the hardware side I designed a custom PCB in KiCad, laying out the Raspberry Pi Pico, the keyboard switches, and a SMD LED and resistor. I then modeled and 3D printed a custom enclosure to house the board and give the pad a solid, finished feel on the desk.',
    'PrimPad grew directly out of an earlier single button HID controller project. PrimPad is small, but it touches everything I enjoy about embedded work: writing firmware, designing the board it runs on, the wiring and testing, and an enclosure I designed myself.',
  ],
  keyMap: [
    { key: 'K1', desc: "Autoclicker, send 'F' every few seconds" },
    { key: 'K2', desc: 'Launch app + skip loading screens' },
    { key: 'K3', desc: 'Open Discord + send message' },
    { key: 'K4', desc: 'Press to make PC shut down in 30s', danger: true },
  ],
  timeline: [
    {
      date: 'June 15, 2026 · 10:13 PM',
      text: "Have a Raspberry Pi Pico + 4 SPST switches on the breadboard. Plan: add four LEDs and each switch corresponds to one LED and lights it up on press.",
    },
    {
      date: 'June 15, 2026 · 11:52 PM',
      text: "Autoclicker functionality implemented on the breadboard. Need to swap the toggle switches functionality for push buttons to match real mechanical keyboard switches.",
    },
    {
      date: 'June 16, 2026 · 12:19 AM',
      text: "Replaced to push button switches. SW1 Autoclicker is complete. LED turns on and the 'F' key is sent at random intervals between 0.5 and 1.5 seconds.",
      img: '/assets/IMG_9982.jpeg',
      imgAlt: 'Breadboard prototype with push button switches',
    },
    {
      date: 'June 17, 2026 · 12:36 AM',
      text: "Added button debouncer to SW1 which fixed the issue where the switch needed to be held down for seconds before the function fired. Started implementing SW2: opening an app through the Windows Start menu.",
    },
    {
      date: 'June 17, 2026 · 2:34 PM',
      text: "All four switch firmware functions are done. Needs testing later. Moving on to schematic design.",
    },
    {
      date: 'June 17, 2026 · 3:05 PM',
      text: "Schematic complete and footprints assigned. Checked the Hive's parts inventory. I am planning to use 4 Cherry MX mechanical keyboard switches. Now arranging parts in the PCB editor.",
      img: '/assets/kicad_layout.png',
      imgAlt: 'KiCad PCB layout',
    },
    {
      date: 'June 17, 2026 · 4:03 PM',
      text: "PCB design finished. Generated Gerber and drill files. Will go to the Hive tomorrow to have the board drilled out.",
    },
    {
      date: 'June 17, 2026 · 10:58 PM',
      text: "SW3 bug: if the target app is minimized but not closed, typing its name in the Start menu and hitting Enter won't reopen it. The app has to be fully closed for the macro to work. Working on a fix.",
    },
    {
      date: 'June 17, 2026 · 11:41 PM',
      text: "Firmware is complete. Fragile, but it works.",
    },
    {
      date: 'June 21, 2026 · 8:42 PM',
      text: "Ordered the PCBs on JLCPCB as a backup in case the Hive machines can't get fixed in time. Also installed Fusion 360 to start designing the 3D enclosure.",
    },
    {
      date: 'July 5, 2026 · 5:29 PM',
      text: "PCBs arrived from JLCPCB.",
    },
    {
      date: 'July 9, 2026 · 3:07 PM',
      text: "Got the SMD red LED and resistor. SMD components were extremely small used the Hive's microscope station to solder them. Struggled but got it done.",
      img: '/assets/wiring.png',
      imgAlt: 'Internals and wiring',
    },
    {
      date: 'July 9, 2026 · 11:59 AM',
      text: "All electronic components are soldered on. Cherry MX switches are mounted. Just needs final testing on PC and keycaps.",
    },
    {
      date: 'July 20, 2026 · 8:29 PM',
      text: "First iteration of the enclosure printed. All PCB mounting holes line up with the board.",
      img: '/assets/3d_design.png',
      imgAlt: '3D printed enclosure',
    },
  ],
  skillsGained: [
    {
      label: 'USB HID & TinyUSB',
      desc: 'Configured USB descriptors so the RP2040 enumerates on any PC as a composite HID device. Part keyboard, part mouse.',
    },
    {
      label: 'Button Debouncing',
      desc: 'Diagnosed why a single press registered as multiple clicks and implemented a 50ms debounce window in firmware to filter it out.',
    },
    {
      label: 'GPIO & Timing Logic',
      desc: 'Used GPIO interrupts to detect presses and built timer spaced macro sequences so the PC has time to respond between each synthetic keypress.',
    },
    {
      label: 'PCB Design (KiCad)',
      desc: "Drew the schematic, assigned footprints against the Hive's actual parts inventory, laid out the board, and generated Gerber and drill files for fabrication.",
    },
    {
      label: 'SMD Soldering & Verification',
      desc: "Hand soldered a SMD LED and resistor under the Hive's microscope, then verified every connection with a multimeter before powering the board.",
    },
    {
      label: '3D Modeling & Printing',
      desc: 'Designed the enclosure from scratch in Fusion 360 and printed it so the PCB mounting holes lined up on the first iteration.',
    },
  ],
}

// RoboPrimp, the featured project at the top of the Projects section.
// Progress mirrors the Status list in the repo README: https://github.com/cyrusyong/delivery_primp
export const roboprimp = {
  badge: 'CURRENT PROJECT',
  title: 'RoboPrimp',
  subtitle: 'Autonomous indoor delivery robot: ROS 2, Gazebo, SLAM, and Nav2',
  link: 'https://github.com/cyrusyong/delivery_primp',
  tags: ['ROS 2', 'C++', 'Gazebo', 'URDF / xacro', 'slam_toolbox', 'Nav2', 'RViz', 'Raspberry Pi', 'micro-ROS', 'GitHub Actions'],
  heroVideo: { src: '/assets/roboprimp/nav2_autonomous_drive.mp4', poster: '/assets/roboprimp/nav2_autonomous_drive.jpg', alt: 'Nav2 driving RoboPrimp to a goal (RViz left, Gazebo right)' },
  heroCaption: 'Nav2 driving the robot to a goal on its own in simulation. RViz on the left, Gazebo on the right.',
  // Shown as a grid of looping clips, like the Demos table in the README.
  gallery: [
    { video: '/assets/roboprimp/rviz_urdf.mp4', src: '/assets/roboprimp/rviz_urdf.jpg', alt: 'URDF model in RViz' },
    { video: '/assets/roboprimp/gazebo_lidar.mp4', src: '/assets/roboprimp/gazebo_lidar.jpg', alt: 'Simulated lidar in Gazebo' },
    { video: '/assets/roboprimp/rviz_lidar.mp4', src: '/assets/roboprimp/rviz_lidar.jpg', alt: 'Lidar scan in RViz' },
    { video: '/assets/roboprimp/teleop_slam_mapping.mp4', src: '/assets/roboprimp/teleop_slam_mapping.jpg', alt: 'Teleop driving while SLAM maps the room' },
  ],
  paragraphs: [
    'RoboPrimp is an autonomous indoor delivery robot I am building on ROS 2 in C++. The goal is a small robot that carries a payload on top and drives itself to a destination, avoiding obstacles along the way.',
    'The whole robot runs end to end in simulation today. I modeled it in URDF/xacro with a differential drive, caster, lidar, and IMU, and spawned it in a custom Gazebo world with walls and obstacles. A ROS–Gazebo bridge carries cmd_vel, odometry, IMU, lidar scans, TF, and joint states into ROS 2. I drove it around with keyboard teleop while slam_toolbox built a map of the room, then used that saved map with Nav2 so the robot plans a path and drives to any goal I click in RViz.',
    'Alongside the simulation I wrote a status hub and a log monitor node with a custom RobotStatus message and SetStatus, SetPosition, and SetBattery services, which will tie into delivery behavior later. GitHub Actions checks formatting with clang-format and builds both packages on every push.',
    'Now I am moving to real hardware: a Raspberry Pi 3B+ running ROS 2 as the main computer, which I set up and manage over SSH, and an STM32 Nucleo-F446RE running micro-ROS for motor and encoder control. Next, an RPLIDAR C1 so the same SLAM and Nav2 setup can run on the physical robot.',
  ],
  sidePanel: 'progress',
  progress: [
    { done: true, text: 'Status hub + log monitor nodes, custom message and services' },
    { done: true, text: 'URDF/xacro model: differential drive, lidar, IMU' },
    { done: true, text: 'Custom Gazebo world + ROS–Gazebo bridge' },
    { done: true, text: 'Keyboard teleop' },
    { done: true, text: 'Mapping with slam_toolbox' },
    { done: true, text: 'Autonomous navigation with Nav2' },
    { done: false, label: 'in progress', text: 'Hardware: Raspberry Pi 3B+ + STM32 Nucleo with micro-ROS' },
    { done: false, label: 'next', text: 'RPLIDAR C1 with SLAM and Nav2 on hardware' },
    { done: false, label: 'next', text: 'Delivery behavior tied to Nav2 goals' },
  ],
  timeline: [
    {
      date: 'Mid Nov 2026',
      text: 'Started the ROS 2 workspace with GitHub Actions CI and clang-format. Created a RobotStatus message, a status hub that publishes it, and a status monitor that subscribes and flags warnings and errors.',
    },
    {
      date: 'Nov 2026',
      text: 'Added SetStatus, SetPosition, and SetBattery services to the hub, with validation like rejecting negative battery levels. Later fixed log spam by having the monitor check which logger a message came from.',
    },
    {
      date: 'Early Dec 2026',
      text: 'Modeled the robot in URDF: two drive wheels, a caster, and a lidar link, each with collision and inertial properties. Converted it to xacro, added a base_footprint, and added the description package to CI.',
      img: '/assets/roboprimp/rviz_urdf.jpg',
      video: '/assets/roboprimp/rviz_urdf.mp4',
      imgAlt: 'URDF model in RViz',
    },
    {
      date: 'Dec 2026 · Week 2',
      text: 'Brought the robot into Gazebo: a custom world with walls, IMU and lidar sensors, a bridge for TF and joint states, RViz launching alongside Gazebo, and keyboard driving with teleop_twist_keyboard.',
      img: '/assets/roboprimp/gazebo_lidar.jpg',
      video: '/assets/roboprimp/gazebo_lidar.mp4',
      imgAlt: 'Simulated lidar in Gazebo',
    },
    {
      date: 'Dec 2026 · Week 2',
      text: 'Added obstacles, a 360 degree lidar scan, and odometry. Drove the robot around with teleop while slam_toolbox built and saved a map of the room.',
      img: '/assets/roboprimp/slam_map.png',
      imgAlt: 'Saved SLAM map of the room',
    },
    {
      date: 'Dec 2026 · Week 2',
      text: 'Autonomous navigation working: Nav2 localizes on the saved map, plans a path around obstacles, and drives to goals set in RViz.',
      img: '/assets/roboprimp/nav2_autonomous_drive.jpg',
      video: '/assets/roboprimp/nav2_autonomous_drive.mp4',
      imgAlt: 'Nav2 autonomous drive',
    },
    {
      date: 'Mid Dec 2026',
      text: 'Started hardware bring up: installed ROS 2 Base on a Raspberry Pi and manage it over SSH from a Linux server. Next is linking it to an STM32 running micro-ROS. Also documented progress in the README with demo clips.',
    },
  ],
  skillsTitle: 'Skills Gained',
  skillsGained: [
    {
      label: 'ROS 2 Nodes & Interfaces',
      desc: 'Wrote C++ (rclcpp) publishers, subscribers, and service servers with a custom message and three custom services.',
    },
    {
      label: 'Robot Modeling (URDF / xacro)',
      desc: 'Built the robot description with links, joints, collision, and inertial properties, then made it parametric with xacro.',
    },
    {
      label: 'Gazebo Simulation',
      desc: 'Built a custom world with sensors and bridged its topics into ROS 2 with ros_gz_bridge so the rest of the stack runs unchanged.',
    },
    {
      label: 'SLAM',
      desc: 'Mapped the room with slam_toolbox from lidar and odometry, and saved the map for navigation.',
    },
    {
      label: 'Autonomous Navigation (Nav2)',
      desc: 'Configured Nav2 for localization, path planning, and driving to goals on the saved map.',
    },
    {
      label: 'CI & Code Quality',
      desc: 'GitHub Actions builds both packages on ROS 2 and enforces clang-format on every push.',
    },
  ],
}

export const featuredProject = roboprimp

// Projects with their own page, opened from a More Projects card with a matching `page` key.
// Each uses the same layout as the featured project.
export const projectPages = { primpad, roboprimp }

export const moreProjects = [
  {
    title: 'PrimPad',
    date: 'May – Aug 2026',
    desc: 'Custom 4 key USB HID macropad, built from the ground up: bare metal C firmware on a Raspberry Pi Pico (RP2040) using TinyUSB, a custom KiCad PCB, and a 3D printed enclosure. Keys run an autoclicker, an app launcher that skips loading screens, a Discord message macro, and a PC shutdown.',
    tags: ['RP2040', 'TinyUSB', 'USB HID', 'KiCad', '3D Printing'],
    link: 'https://github.com/cyrusyong/macropad',
    image: { src: '/assets/final_cropped.jpg', alt: 'PrimPad macropad' },
    // Opens the full project page (see projectPages below).
    page: 'primpad',
  },
  {
    title: 'STM32 Temp Data Logger',
    link: 'https://github.com/cyrusyong/temperature_logger',
    date: 'Jun – Aug 2026',
    desc: 'Bare metal C on STM32 sampling a BME280 (temp / humidity / pressure) over I2C at a set interval, logging timestamped readings to a FAT32 microSD over SPI for analysis.',
    tags: ['BME280', 'I2C', 'SPI / FatFS'],
  },
  {
    title: 'USB HID Autoclicker',
    date: 'May – Jun 2026',
    desc: 'Bare metal RP2040 firmware built from scratch, emulating a USB HID keyboard over TinyUSB, paired with a custom PCB designed in KiCad. The predecessor to PrimPad.',
    tags: ['RP2040', 'TinyUSB', 'KiCad'],
  },
  {
    title: 'LTC2308 ADC for SCOMP',
    date: 'Jan – May 2026',
    desc: 'Custom VHDL I/O peripheral letting a 16 bit SCOMP processor read a 12 bit LTC2308 ADC over SPI. A 5 state FSM manages 25 MHz SPI timing behind a memory mapped register interface.',
    tags: ['VHDL', 'FPGA', 'SPI'],
  },
]

// status is one of: 'completed', 'in-progress', 'next', 'goal'
export const roadmap = [
  {
    status: 'completed',
    title: 'Learn Core Peripherals',
    desc: 'Learned the fundamentals in C: GPIO, ADC, DAC, DMA, Timers, Interrupts, and Watchdogs.',
  },
  {
    status: 'in-progress',
    title: 'Master STM32 and Peripherals',
    desc: 'Learn STM32 and C while brushing up on the core peripheral concepts.',
  },
  {
    status: 'in-progress',
    title: 'Communication Protocols',
    desc: 'Dig into the protocols like SPI, I2C, UART. Explore additional protocols like WiFi, Bluetooth and CAN.',
  },
  {
    status: 'next',
    title: 'Real Time Operating Systems',
    desc: 'Learn RTOS concepts like tasks, scheduling, and synchronization and build a project using FreeRTOS.',
  },
  {
    status: 'in-progress',
    title: 'Robotics with ROS 2',
    desc: 'Building an autonomous delivery robot in C++ on ROS 2. SLAM mapping and Nav2 autonomous navigation work in Gazebo simulation; next is bringing it up on real hardware with a Raspberry Pi and an STM32 running micro-ROS.',
  },
  {
    status: 'next',
    title: 'Complete the Robotics Minor',
    desc: 'Finish the Robotics minor at Georgia Tech and apply it to autonomous systems like perception, navigation, and control.',
  },
  {
    status: 'completed',
    title: 'Land an Embedded Internship',
    desc: 'Apply my skills on a real team to ship out firmware and learn the industry standard.',
  },
  {
    status: 'goal',
    title: 'Embedded Systems Engineer',
    desc: 'The destination: a full time role designing and shipping embedded systems for a living.',
  },
]

export const resume = {
  // Replace this PDF in public/assets when the resume changes.
  file: '/assets/cyrus_resume_embedded_2027.pdf',
  downloadName: 'Cyrus-Yong-Resume.pdf',
}

export const contacts = [
  { label: 'Email', value: 'cyong34@gatech.edu', href: 'mailto:cyong34@gatech.edu' },
  { label: 'GitHub', value: 'github.com/cyrusyong', href: 'https://github.com/cyrusyong', external: true },
  { label: 'LinkedIn', value: 'in/cyrus-yong', href: 'https://www.linkedin.com/in/cyrus-yong/', external: true },
  { label: 'Phone', value: '(678) 756-6713', href: 'tel:+16787566713' },
]
