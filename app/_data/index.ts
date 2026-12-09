

export const navItems = [
    { name: "About", link: "#about" },
    { name: "Projects", link: "#projects" },
    { name: "Skills", link: "#skills" },
    { name: "Experiences", link: "#experiences" },
    { name: "Contact", link: "#contact" },
];

export const gridItems = [
    {
        id: 1,
        title: "I believe open, ongoing communication is the key to a successful project",
        description: "",
        className: "lg:col-span-3 md:col-span-6 md:row-span-2 md:min-h-[60vh]",
        imgClassName: "w-full h-full",
        titleClassName: "justify-end",
        img: "/b1.svg",
        spareImg: "",
    },
    {
        id: 2,
        title: "Bachelor’s degree in Computer and Information Science from Mansoura University, with GPA 3.61",
        description: "",
        className: "lg:col-span-2 md:col-span-3 ",
        imgClassName: "",
        titleClassName: "justify-start",
        img: "",
        spareImg: "",
    },
    {
        id: 3,
        title: "My tech stack",
        description: "I constantly try to improve",
        className: "lg:col-span-2 md:col-span-3 ",
        imgClassName: "",
        titleClassName: "justify-center",
        img: "",
        spareImg: "",
    },
    {
        id: 4,
        title: "Where beautiful design meets powerful API integration.",
        description: "",
        className: "lg:col-span-2 md:col-span-3 md:row-span-1",
        imgClassName: "h-full w-full",
        titleClassName: "justify-start",
        img: "/grid.svg",
        spareImg: "/b4.svg",
    },

    {
        id: 5,
        title: "Exploring the latest front-end tools for faster and smarter web solutions",
        description: "The Inside Scoop",
        className: "md:col-span-3 md:row-span-2",
        imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
        titleClassName: "justify-center md:justify-start lg:justify-center",
        img: "/b5.svg",
        spareImg: "/grid.svg",
    },
    {
        id: 6,
        title: "Your vision, my code, contact me and let’s make it real!",
        description: "",
        className: "lg:col-span-2 md:col-span-3 md:row-span-1",
        imgClassName: "",
        titleClassName: "justify-center md:max-w-full max-w-64 text-center",
        img: "",
        spareImg: "",
    },
];

export const projects = [

    {
        id: 1,
        title: "the wild oasis",
        des: "A hotel cabins booking website where users can log in, view cabin details, book cabins, and manage their reservations.",
        img: "/oasis.png",
        iconLists: ["/next.svg", "/tail.svg", "/supabase.svg", "/GoogleCloud.svg"],
        demo: "https://the-wild-oasis-seven-green.vercel.app/",
        github: "https://github.com/saramedhat258/the-wild-oasis"
    },
    {
        id: 2,
        title: "Furniture E-commerce",
        des: "Responsive E-commerce website with authentication, product filtering, cart, and checkout features.",
        img: "/e-commerce.png",
        iconLists: ["/re.svg", "/tail.svg", "Vite.js.svg", "Node.js.svg", "/MongoDB.svg"],
        demo: "",
        github: "https://github.com/saramedhat258/React-full-e-commerce"
    },
    {
        id: 3,
        title: "Gemini Clone",
        des: "context-aware responses, and isolated chat histories. Includes customizable prompt shortcuts for seamless interactions.",
        img: "/Gemini.png",
        iconLists: ["/re.svg", "/Bootstrap.svg", "/CSS3.svg", "Vite.js.svg"],
        demo: "https://saramedhat258.github.io/Gemini-clone/",
        github: "https://github.com/saramedhat258/Gemini-clone"
    },
    {
        id: 4,
        title: "Zakrny",
        des: "“Islamic website for daily spiritual reminders — includes Morning & Evening Azkar,full Quran reading & audio, and more...”",
        img: "/zakrny.png",
        iconLists: ["/HTML5.svg", "/JavaScript.svg", "/CSS3.svg"],
        demo: "https://saramedhat258.github.io/Zakrny/",
        github: "https://github.com/saramedhat258/Zakrny"
    },

];

export const skills = ['/HTML5.svg', "/CSS3.svg", '/JavaScript.svg', '/ts.svg', '/React.svg', '/next.svg', '/Redux.svg', '/vsc.svg', '/MaterialUI.svg', '/supabase.svg', '/Git.svg', '/GitHub.svg', '/tail.svg', '/Bootstrap.svg', '/shadcn.svg', '/Vite.js.svg','/nestjs.svg','/expressjs.svg','/graphql.svg'];

export const workExperience = [
    {
        id: 1,
        title: "ITI - Frontend Training    ",
        desc: "A focused one-month internship program introducing fundamentals and advanced concepts of Frontend Reactjs.",
        thumbnail: "/exp1.svg",
    },
    {
        id: 2,
        title: "ITI - Intensive Training Program (ITP) ",
        desc: "A focused six-months internship program in MEARN Full-stack web development track. ",
        thumbnail: "/exp4.svg",
    },
    {
        id: 3,
        title: "Udemy - jonas Frontend Course ",
        desc: "Master modern React from beginner to advanced! Next.js, Context API, React Query, Redux, Tailwind, advanced patterns.",
        thumbnail: "/exp3.svg",
    }, {
        id: 4,
        title: "CCIC - Frontend training",
        desc: "Developed ReactJS applications using Bootstrap for responsive design, while strengthening core skills in HTML5, CSS3, and JS.",
        thumbnail: "/exp2.svg",
    },

];