export type SideQuest = {
  label: string;
  title: string;
  description: string;
  meta: string;
};

export type CurrentFocus = {
  updated: string;
  primary: {
    title: string;
    description: string;
    statusTags: string[];
    techTags: string[];
  };
  sideQuests: SideQuest[];
};

export const currently: CurrentFocus = {
  updated: "December 2026",
  primary: {
    title: "Nand2Tetris",
    description:
      "Nand2Tetris is a hands-on computer science course where you build a complete, working computer system from scratch—starting from basic NAND logic gates and ending with an operating system capable of running Tetris.",
    statusTags: ["In Progress"],
    techTags: ["HDL ", "Hack Assembly", "VM Language", "Jack "],
  },
  sideQuests: [
    {
      label: "Reading",
      title: "Operating Systems: Three Easy Pieces",
      description:
        "Operating Systems: Three Easy Pieces is a popular, free computer science textbook that teaches how modern operating systems work through three core concepts: virtualization (CPU and memory), concurrency (threads and locks), and persistence (disks and file systems).",
      meta: "",
    },
    {
      label: "Experimenting",
      title: "Computer Networking",
      description:
        "Exploring the fundamentals of computer networking, including protocols, architectures, and the underlying mechanisms that enable communication between devices.",
      meta: "",
    },
  ],
};
